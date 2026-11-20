import { useCallback, useId, useMemo, useState } from 'react';
import { FieldsetBase, FieldsetProps } from '../fieldset/FieldsetBase';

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
