import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { DatePicker, type DatePickerProps } from '../form/date-picker/DatePicker';
import { useFocusTarget } from './useFocusTarget';

export interface RhfDatePickerProps<T extends FieldValues> extends Omit<
  DatePickerProps,
  'value' | 'defaultValue' | 'onChange'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/**
 * `DatePicker` whose value lives in the form as `{ year, month, day }`.
 * Put it in an `RhfFieldset` with the same `name`, which shows the error.
 */
export function RhfDatePicker<T extends FieldValues = FieldValues>({
  name,
  rules,
  ...rest
}: RhfDatePickerProps<T>) {
  const { control } = useFormContext<T>();
  const { field } = useController({ control, name, rules });
  const wrapper = useFocusTarget(field.ref);

  return (
    <div ref={wrapper} onBlur={field.onBlur}>
      <DatePicker {...rest} value={field.value} onChange={field.onChange} />
    </div>
  );
}
