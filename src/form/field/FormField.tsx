import { type ReactNode } from 'react';
import { Field, type FieldProps } from './Field';
import * as s from './Field.css';
import { FieldDescription } from './FieldDescription';
import { FieldError } from './FieldError';
import { FieldLabel, type FieldLabelProps } from './FieldLabel';
import { RequiredMark } from './RequiredMark';

export interface FormFieldProps extends Omit<FieldProps, 'invalid'> {
  label: ReactNode;
  /** Help text shown between the label and the control. */
  description?: ReactNode;
  /** Error message. When set, the control is marked invalid. */
  error?: ReactNode;
  /** Text of the required mark. */
  requiredLabel?: ReactNode;
  labelSize?: FieldLabelProps['size'];
  /**
   * Under the control, at the right of the error: a `CharacterCount`. The error starts at the left
   * and the count stays at the right, on one line.
   */
  count?: ReactNode;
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
  count,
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
      {count === undefined && error && <FieldError>{error}</FieldError>}
      {count !== undefined && (
        <div className={s.below}>
          {error && <FieldError className={s.belowError}>{error}</FieldError>}
          <div className={s.belowCount}>{count}</div>
        </div>
      )}
    </Field>
  );
}
