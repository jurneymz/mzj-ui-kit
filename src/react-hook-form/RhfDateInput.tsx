import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { DateInput, type DateInputProps } from '../form/date-input/DateInput';
import { useFocusTarget } from './useFocusTarget';

export interface RhfDateInputProps<T extends FieldValues> extends Omit<
  DateInputProps,
  'value' | 'defaultValue' | 'onChange'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/**
 * `DateInput` whose value lives in the form as `{ year, month, day }`.
 * Put it in an `RhfFieldset` with the same `name`, which shows the error.
 */
export function RhfDateInput<T extends FieldValues = FieldValues>({
  name,
  rules,
  ...rest
}: RhfDateInputProps<T>) {
  const { control } = useFormContext<T>();
  const { field } = useController({ control, name, rules });
  const wrapper = useFocusTarget(field.ref);

  return (
    <div ref={wrapper} onBlur={field.onBlur}>
      <DateInput {...rest} value={field.value} onChange={field.onChange} />
    </div>
  );
}
