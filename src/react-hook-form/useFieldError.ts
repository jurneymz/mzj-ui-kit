import {
  get,
  useFormContext,
  useFormState,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';

/** Message of the error at `name`, if any. Reads only that field's state, so other fields do not re-render. */
export function useFieldError<T extends FieldValues>(name: FieldPath<T>): string | undefined {
  const { control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  return messageOf(get(errors, name));
}

/** The text to show for a React Hook Form error. A rule without a message still needs something on screen. */
export function messageOf(error: { message?: unknown } | undefined): string | undefined {
  if (!error) return undefined;
  if (typeof error.message === 'string' && error.message !== '') return error.message;
  return 'Invalid value';
}
