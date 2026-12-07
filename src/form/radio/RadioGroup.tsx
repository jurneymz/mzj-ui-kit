import { useId, useMemo } from 'react';
import { FieldsetBase, type FieldsetProps } from '../fieldset/FieldsetBase';
import { useControllableState } from '../../hooks/useControllableState';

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
  // No radio is selected until one is chosen, which the group stores as ''.
  const [current, select] = useControllableState(value, defaultValue ?? '', onChange);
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
