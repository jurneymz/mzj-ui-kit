import type { ReactNode } from 'react';
import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { Combobox, type ComboboxProps } from '../form/combobox/Combobox';
import { FormField } from '../form/field/FormField';
import { useMessages } from '../locale/LocaleContext';
import { messageOf } from './useFieldError';

export interface RhfComboboxProps<T extends FieldValues> extends Omit<
  ComboboxProps,
  'name' | 'value' | 'defaultValue' | 'onChange'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
  label: ReactNode;
  /** Help text shown between the label and the input. */
  description?: ReactNode;
  required?: boolean;
}

/**
 * `Combobox` with its label and error, whose chosen value lives in the form.
 * It brings its own `FormField` (do not put it in an `RhfField`): the form stores the option value,
 * not the text typed into the input.
 */
export function RhfCombobox<T extends FieldValues = FieldValues>({
  name,
  rules,
  label,
  description,
  required,
  ...rest
}: RhfComboboxProps<T>) {
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ control, name, rules });
  const { ref, value, onChange, onBlur } = field;
  const messages = useMessages();

  return (
    <FormField
      label={label}
      description={description}
      required={required}
      error={messageOf(fieldState.error, messages.field.invalid)}
    >
      <Combobox
        {...rest}
        ref={ref}
        value={String(value ?? '')}
        onChange={onChange}
        onBlur={onBlur}
      />
    </FormField>
  );
}
