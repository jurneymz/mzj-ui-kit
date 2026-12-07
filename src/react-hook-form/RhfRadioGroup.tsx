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

const SELECTED = 'input:checked:not(:disabled)';
const USABLE = 'input:not(:disabled)';

/** Moves the focus to the selected radio of a group, or to the first one that can be used. */
function focusRadio(groupId: string) {
  const group = document.getElementById(groupId);
  if (!group) return;
  const selected = group.querySelector<HTMLInputElement>(SELECTED);
  if (selected) {
    selected.focus();
    return;
  }
  group.querySelector<HTMLInputElement>(USABLE)?.focus();
}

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
    ref({ focus: () => focusRadio(groupId) });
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
