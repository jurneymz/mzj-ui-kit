import {
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { Checkbox, type CheckboxProps } from '../form/checkbox/Checkbox';

export interface RhfCheckboxProps<T extends FieldValues> extends Omit<CheckboxProps, 'name'> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/**
 * `Checkbox` registered by name. One box gives a boolean; several with the same `name` and different
 * `value`s give an array. Put them in an `RhfFieldset` to show the error.
 */
export function RhfCheckbox<T extends FieldValues = FieldValues>({
  name,
  rules,
  ...rest
}: RhfCheckboxProps<T>) {
  const { register } = useFormContext<T>();
  return <Checkbox {...rest} {...register(name, rules)} />;
}
