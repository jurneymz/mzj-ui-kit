import { useContext } from 'react';
import { joinIds } from '../../theme/refs';
import { FieldContext } from './FieldContext';

interface ControlAria {
  id?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
  'aria-required'?: boolean | 'true' | 'false';
}

/**
 * Connects a control to the `Field` around it: id, description, error and required state.
 * `Input`, `Textarea` and `Select` call this already. Use it to plug a custom control into a field.
 * Outside a `Field` it returns the props unchanged, with `invalid` mapped to `aria-invalid`.
 */
export function useFieldControl<P extends ControlAria>(props: P, invalid?: boolean): P {
  const field = useContext(FieldContext);

  // The control's own `invalid` prop wins; otherwise the field decides.
  let isInvalid = field.invalid;
  if (invalid !== undefined) isInvalid = invalid;

  const result = { ...props };
  // Anything the caller set explicitly is kept. The field only fills in what is missing.
  if (result.id === undefined) result.id = field.controlId;
  if (result['aria-invalid'] === undefined && isInvalid) result['aria-invalid'] = true;
  if (result['aria-required'] === undefined && field.required) result['aria-required'] = true;
  result['aria-describedby'] = joinIds(
    props['aria-describedby'],
    field.has.description && field.descriptionId,
    field.has.error && isInvalid && field.errorId,
  );
  return result;
}
