import { type ReactNode } from 'react';
import {
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
  type UseFormRegisterReturn,
} from 'react-hook-form';
import { FormField, type FormFieldProps } from '../form/field/FormField';
import { useFieldError } from './useFieldError';

export interface RhfFieldProps<T extends FieldValues> extends Omit<
  FormFieldProps,
  'error' | 'children'
> {
  /** Field name, as in `register(name)`. */
  name: FieldPath<T>;
  /** Validation rules, as in `register(name, rules)`. Not needed when the form uses a resolver (zod etc.). */
  rules?: RegisterOptions<T, FieldPath<T>>;
  /**
   * A control (`Input`, `Textarea`, `Select`, `EmailInput`), which is registered for you even when it
   * is wrapped in other elements. Or a function, when you need the register props yourself.
   */
  children: ReactNode | ((field: UseFormRegisterReturn) => ReactNode);
}

/** `FormField` that registers its control and shows that field's error. */
export function RhfField<T extends FieldValues = FieldValues>({
  name,
  rules,
  children,
  ...rest
}: RhfFieldProps<T>) {
  const { register } = useFormContext<T>();
  const error = useFieldError<T>(name);
  const field = register(name, rules);

  // A function child gets the register props to place itself.
  if (typeof children === 'function') {
    return (
      <FormField error={error} {...rest}>
        {children(field)}
      </FormField>
    );
  }

  // Otherwise the field hands them to the control inside, however deep it is nested.
  return (
    <FormField error={error} controlProps={field} {...rest}>
      {children}
    </FormField>
  );
}
