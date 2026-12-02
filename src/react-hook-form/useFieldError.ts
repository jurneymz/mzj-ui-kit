import {
  get,
  useFormContext,
  useFormState,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { useMessages } from '../locale/LocaleContext';

/** Message of the error at `name`, if any. Reads only that field's state, so other fields do not re-render. */
export function useFieldError<T extends FieldValues>(name: FieldPath<T>): string | undefined {
  const { control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  const { field } = useMessages();
  return messageOf(get(errors, name), field.invalid);
}

/** The text to show for a React Hook Form error. A rule without a message still needs something on screen. */
export function messageOf(
  error: { message?: unknown } | undefined,
  fallback: string,
): string | undefined {
  if (!error) return undefined;
  if (typeof error.message === 'string') {
    if (error.message !== '') return error.message;
  }
  return fallback;
}
