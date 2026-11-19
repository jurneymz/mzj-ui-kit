import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { AttentionFillIcon } from '../icons';
import { cx } from '../theme/cx';
import { joinIds } from '../theme/refs';
import * as s from './Field.css';

/* ------------------------------------------------------------------ context */

type Part = 'description' | 'error';

interface FieldContextValue {
  /** Undefined outside a `Field`. */
  controlId: string | undefined;
  descriptionId: string | undefined;
  errorId: string | undefined;
  has: Record<Part, boolean>;
  invalid: boolean;
  required: boolean;
  register: (part: Part) => () => void;
}

/**
 * What a control sees when it is not inside a `Field`. Having a complete value here means
 * the code below never has to ask "is there a field?" before reading from it.
 */
const noField: FieldContextValue = {
  controlId: undefined,
  descriptionId: undefined,
  errorId: undefined,
  has: { description: false, error: false },
  invalid: false,
  required: false,
  register: () => () => undefined,
};

const FieldContext = createContext<FieldContextValue>(noField);

interface ControlAria {
  id?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
  'aria-required'?: boolean | 'true' | 'false';
}

/**
 * Connects a control to the `Field` around it: id, description, error and required state.
 * `Input`, `Textarea` and `Select` call this already. Use it to plug a custom control into a field.
 * Outside a `Field` it returns the props unchanged, with `invalid` mapped to `aria-invalid`.
 */
export function useFieldControl<P extends ControlAria>(props: P, invalid?: boolean): P {
  const field = useContext(FieldContext);

  // The control's own `invalid` prop wins; otherwise the field decides.
  let isInvalid = field.invalid;
  if (invalid !== undefined) isInvalid = invalid;

  const result = { ...props };
  // Anything the caller set explicitly is kept. The field only fills in what is missing.
  if (result.id === undefined) result.id = field.controlId;
  if (result['aria-invalid'] === undefined && isInvalid) result['aria-invalid'] = true;
  if (result['aria-required'] === undefined && field.required) result['aria-required'] = true;
  result['aria-describedby'] = joinIds(
    props['aria-describedby'],
    field.has.description && field.descriptionId,
    field.has.error && isInvalid && field.errorId,
  );
  return result;
}

/* -------------------------------------------------------------------- parts */

export interface FieldProps extends ComponentPropsWithoutRef<'div'> {
  /** Marks the control as invalid. Defaults to true whenever a `FieldError` is rendered inside. */
  invalid?: boolean;
  /** Tells assistive technology that an answer is needed. Show it with `RequiredMark` in the label. */
  required?: boolean;
  /** Id for the control. Generated when omitted. */
  controlId?: string;
}

/** Groups one control with its label, description and error, and wires their ids together. */
export function Field({
  invalid,
  required = false,
  controlId,
  className,
  children,
  ...rest
}: FieldProps) {
  const auto = useId();
  const [has, setHas] = useState<Record<Part, boolean>>({ description: false, error: false });
  const register = useCallback((part: Part) => {
    setHas((prev) => ({ ...prev, [part]: true }));
    return () => setHas((prev) => ({ ...prev, [part]: false }));
  }, []);
  const value = useMemo<FieldContextValue>(
    () => ({
      controlId: controlId ?? `${auto}-control`,
      descriptionId: `${auto}-description`,
      errorId: `${auto}-error`,
      has,
      invalid: invalid ?? has.error,
      required,
      register,
    }),
    [auto, controlId, has, invalid, required, register],
  );
  return (
    <FieldContext.Provider value={value}>
      <div className={cx(s.field, className)} {...rest}>
        {children}
      </div>
    </FieldContext.Provider>
  );
}

export interface FieldLabelProps extends ComponentPropsWithoutRef<'label'> {
  /** lg 18px, md 16px (default), sm 14px. */
  size?: 'lg' | 'md' | 'sm';
}

/** The visible label. Points at the control of the surrounding `Field`. */
export function FieldLabel({
  size = 'md',
  className,
  htmlFor,
  children,
  ...rest
}: FieldLabelProps) {
  const field = useContext(FieldContext);
  return (
    <label className={cx(s.label[size], className)} htmlFor={htmlFor ?? field.controlId} {...rest}>
      {children}
    </label>
  );
}

export interface RequiredMarkProps extends ComponentPropsWithoutRef<'span'> {
  /** Shown as text, never as an asterisk or colour alone. */
  children?: ReactNode;
}

/** "Required" written out next to a label or legend. */
export function RequiredMark({ className, children = 'Required', ...rest }: RequiredMarkProps) {
  return (
    <span className={cx(s.required, className)} {...rest}>
      {children}
    </span>
  );
}

/** Help text placed before the control so it is read before typing. Announced with the control. */
export function FieldDescription({ className, id, ...rest }: ComponentPropsWithoutRef<'p'>) {
  const field = useContext(FieldContext);
  const { register } = field;
  useEffect(() => register('description'), [register]);
  return <p className={cx(s.description, className)} id={id ?? field.descriptionId} {...rest} />;
}

/** What is wrong and how to fix it. Rendering it marks the control invalid and links the message to it. */
export function FieldError({ className, id, children, ...rest }: ComponentPropsWithoutRef<'p'>) {
  const field = useContext(FieldContext);
  const { register } = field;
  useEffect(() => register('error'), [register]);
  return (
    <p className={cx(s.error, className)} id={id ?? field.errorId} {...rest}>
      <AttentionFillIcon size={16} className={s.errorIcon} />
      <span>{children}</span>
    </p>
  );
}

/* ---------------------------------------------------------------- assembled */

export interface FormFieldProps extends Omit<FieldProps, 'invalid'> {
  label: ReactNode;
  /** Help text shown between the label and the control. */
  description?: ReactNode;
  /** Error message. When set, the control is marked invalid. */
  error?: ReactNode;
  /** Text of the required mark. */
  requiredLabel?: ReactNode;
  labelSize?: FieldLabelProps['size'];
  /** The control: `Input`, `Textarea`, `Select`, or anything that calls `useFieldControl`. */
  children: ReactNode;
}

/**
 * Label, description, control and error in the DADS order.
 * For any other layout, build it from `Field`, `FieldLabel`, `FieldDescription` and `FieldError`.
 */
export function FormField({
  label,
  description,
  error,
  required,
  requiredLabel,
  labelSize,
  children,
  ...rest
}: FormFieldProps) {
  return (
    <Field invalid={Boolean(error)} required={required} {...rest}>
      <FieldLabel size={labelSize}>
        {label}
        {required && <RequiredMark>{requiredLabel}</RequiredMark>}
      </FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      {children}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
