import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { Switch, type SwitchProps } from '../form/switch/Switch';

export interface RhfSwitchProps<T extends FieldValues> extends Omit<
  SwitchProps,
  'name' | 'checked' | 'defaultChecked' | 'onChange'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/** `Switch` whose state lives in the form as a boolean. */
export function RhfSwitch<T extends FieldValues = FieldValues>({
  name,
  rules,
  ...rest
}: RhfSwitchProps<T>) {
  const { control } = useFormContext<T>();
  const { field } = useController({ control, name, rules });
  const { ref, value, onChange, onBlur } = field;

  return (
    <Switch {...rest} ref={ref} checked={Boolean(value)} onChange={onChange} onBlur={onBlur} />
  );
}
