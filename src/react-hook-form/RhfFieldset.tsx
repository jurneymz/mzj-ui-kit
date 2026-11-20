import { type FieldPath, type FieldValues } from 'react-hook-form';
import { Fieldset } from '../form/fieldset/Fieldset';
import { type FieldsetProps } from '../form/fieldset/FieldsetBase';
import { useFieldError } from './useFieldError';

export interface RhfFieldsetProps<T extends FieldValues> extends Omit<FieldsetProps, 'error'> {
  /** Field whose error the group shows. */
  name: FieldPath<T>;
}

/** `Fieldset` that shows the error of `name`. For checkboxes. */
export function RhfFieldset<T extends FieldValues = FieldValues>({
  name,
  ...rest
}: RhfFieldsetProps<T>) {
  return <Fieldset error={useFieldError<T>(name)} {...rest} />;
}
