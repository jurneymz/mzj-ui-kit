import type { ReactNode } from 'react';
import { get, useFormState, type FieldPath, type FieldValues } from 'react-hook-form';
import { ErrorSummary } from '../form/error-summary/ErrorSummary';
import { useMessages } from '../locale/LocaleContext';
import { messageOf } from './useFieldError';

export interface RhfErrorSummaryProps<T extends FieldValues> {
  /**
   * The fields in the order they appear in the form, so the list reads top to bottom.
   * Without it the order is the one React Hook Form reports, which may differ.
   */
  names?: FieldPath<T>[];
  /** Default: "There is a problem". */
  title?: ReactNode;
}

/**
 * `ErrorSummary` filled from the form's errors. Put it at the top, inside `Form`.
 * It appears when a submit fails and shrinks as each field is corrected.
 */
export function RhfErrorSummary<T extends FieldValues = FieldValues>({
  names,
  title,
}: RhfErrorSummaryProps<T>) {
  const { errors } = useFormState<T>();
  const order = names ?? (Object.keys(errors) as FieldPath<T>[]);

  const { field } = useMessages();

  const items = [];
  for (const name of order) {
    const message = messageOf(get(errors, name), field.invalid);
    if (message) items.push({ name, message });
  }

  return <ErrorSummary errors={items} title={title} />;
}
