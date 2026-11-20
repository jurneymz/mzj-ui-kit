import { cloneElement, type ReactElement, type ReactNode } from 'react';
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
   * One control (`Input`, `Textarea`, `Select`, `EmailInput`): it is registered for you.
   * Or a function, when you need the register props yourself.
   */
  children: ReactElement | ((field: UseFormRegisterReturn) => ReactNode);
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

  // A function child gets the register props to place itself; an element child gets them added.
  let control: ReactNode;
  if (typeof children === 'function') control = children(field);
  else control = cloneElement(children, field);

  return (
    <FormField error={error} {...rest}>
      {control}
    </FormField>
  );
}
