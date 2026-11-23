import { useEffect, useId } from 'react';
import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { RadioGroup, type RadioGroupProps } from '../form/radio/RadioGroup';
import { messageOf } from './useFieldError';
import { useMessages } from '../locale/LocaleContext';

export interface RhfRadioGroupProps<T extends FieldValues> extends Omit<
  RadioGroupProps,
  'name' | 'value' | 'defaultValue' | 'onChange' | 'error'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/** `RadioGroup` whose value lives in the form. Put plain `Radio` elements inside. */
export function RhfRadioGroup<T extends FieldValues = FieldValues>({
  name,
  rules,
  id,
  ...rest
}: RhfRadioGroupProps<T>) {
  const auto = useId();
  const groupId = id ?? auto;
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ control, name, rules });
  const messages = useMessages();
  // On a failed submit React Hook Form focuses the field: send that to the selected (or first) radio.
  const { ref } = field;
  useEffect(() => {
    ref({
      focus: () => {
        const group = document.getElementById(groupId);
        if (!group) return;
        // The selected radio if there is one, otherwise the first that can be used.
        const target =
          group.querySelector<HTMLInputElement>('input:checked:not(:disabled)') ??
          group.querySelector<HTMLInputElement>('input:not(:disabled)');
        if (target) target.focus();
      },
    });
  });
  return (
    <RadioGroup
      {...rest}
      id={groupId}
      name={field.name}
      value={String(field.value ?? '')}
      onChange={field.onChange}
      onBlur={field.onBlur}
      error={messageOf(fieldState.error, messages.field.invalid)}
    />
  );
}
