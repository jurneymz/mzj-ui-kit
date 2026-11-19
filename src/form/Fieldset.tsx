import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { cx } from '../theme/cx';
import { joinIds } from '../theme/refs';
import { FieldDescription, FieldError, RequiredMark } from './Field';
import * as s from './Fieldset.css';

export type ChoiceSize = 'sm' | 'md' | 'lg';

interface GroupContextValue {
  invalid: boolean;
  size: ChoiceSize;
  /** Set by RadioGroup only. */
  radio?: { name: string; value: string | undefined; select: (value: string) => void };
}

/** What a `Checkbox` or `Radio` sees when it stands alone, so it never has to check for a group. */
const noGroup: GroupContextValue = { invalid: false, size: 'md', radio: undefined };

const GroupContext = createContext<GroupContextValue>(noGroup);

/**
 * Size, error state and radio wiring for a `Checkbox` or `Radio`.
 * The control's own props win; anything it leaves out comes from the group around it.
 */
export function useChoiceGroup(own: { size?: ChoiceSize; invalid?: boolean }) {
  const group = useContext(GroupContext);
  return {
    size: own.size ?? group.size,
    invalid: own.invalid ?? group.invalid,
    radio: group.radio,
  };
}

export interface FieldsetProps extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'children'> {
  /** The question the group answers. Read out before each option. */
  legend: ReactNode;
  description?: ReactNode;
  /** Error message for the group as a whole. Marks every option invalid. */
  error?: ReactNode;
  required?: boolean;
  requiredLabel?: ReactNode;
  /** Size of every `Checkbox` and `Radio` inside. */
  size?: ChoiceSize;
  /** Stack the options (default) or lay them in a row that wraps. */
  orientation?: 'vertical' | 'horizontal';
  children: ReactNode;
}

/** A group of checkboxes or related controls under one question. Uses `<fieldset>` and `<legend>`. */
export function Fieldset(props: FieldsetProps) {
  return <FieldsetBase {...props} />;
}

function FieldsetBase({
  legend,
  description,
  error,
  required,
  requiredLabel,
  size = 'md',
  orientation = 'vertical',
  radio,
  className,
  children,
  ...rest
}: FieldsetProps & { radio?: GroupContextValue['radio'] }) {
  const id = useId();
  const invalid = Boolean(error);
  const group = useMemo(() => ({ invalid, size, radio }), [invalid, size, radio]);
  const describedBy = joinIds(
    rest['aria-describedby'],
    Boolean(description) && `${id}-description`,
    invalid && `${id}-error`,
  );
  return (
    <fieldset {...rest} className={cx(s.fieldset, className)} aria-describedby={describedBy}>
      <legend className={s.legend}>
        {legend}
        {required && <RequiredMark>{requiredLabel}</RequiredMark>}
      </legend>
      {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
      <GroupContext.Provider value={group}>
        <div className={s.items[orientation]}>{children}</div>
      </GroupContext.Provider>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}

export interface RadioGroupProps extends Omit<FieldsetProps, 'onChange' | 'defaultValue'> {
  /** Shared `name` of the radios. Generated when omitted. */
  name?: string;
  /** Selected value (controlled). */
  value?: string;
  /** Selected value at first render (uncontrolled). */
  defaultValue?: string;
  onChange?: (value: string) => void;
}

/** One choice out of several. Put `Radio` elements inside; the group gives them their name and state. */
export function RadioGroup({
  name,
  value,
  defaultValue,
  onChange,
  required,
  ...rest
}: RadioGroupProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const select = useCallback(
    (next: string) => {
      setInner(next);
      onChange?.(next);
    },
    [onChange],
  );
  const radio = useMemo(
    () => ({ name: name ?? auto, value: current, select }),
    [name, auto, current, select],
  );
  return (
    <FieldsetBase
      role="radiogroup"
      aria-required={required || undefined}
      aria-invalid={Boolean(rest.error) || undefined}
      required={required}
      radio={radio}
      {...rest}
    />
  );
}
