import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { DateRangePicker, type DateRangePickerProps } from '../form/date-picker/DateRangePicker';
import { useFocusTarget } from './useFocusTarget';

export interface RhfDateRangePickerProps<T extends FieldValues> extends Omit<
  DateRangePickerProps,
  'value' | 'defaultValue' | 'onChange'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/**
 * `DateRangePicker` whose value lives in the form as `{ start, end }`, each `{ year, month, day }`.
 * Put it in an `RhfFieldset` with the same `name`, which shows the error.
 */
export function RhfDateRangePicker<T extends FieldValues = FieldValues>({
  name,
  rules,
  ...rest
}: RhfDateRangePickerProps<T>) {
  const { control } = useFormContext<T>();
  const { field } = useController({ control, name, rules });
  const wrapper = useFocusTarget(field.ref);

  return (
    <div ref={wrapper} onBlur={field.onBlur}>
      <DateRangePicker {...rest} value={field.value} onChange={field.onChange} />
    </div>
  );
}
