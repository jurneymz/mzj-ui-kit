import { useContext, type Ref } from 'react';
import { joinIds } from '../../theme/refs';
import { FieldContext } from './FieldContext';

interface ControlInput {
  id?: string;
  name?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
  'aria-required'?: boolean | 'true' | 'false';
  onChange?: (event: never) => unknown;
  onBlur?: (event: never) => unknown;
}

type Handler = ((event: never) => unknown) | undefined;

/** Calls the control's own handler, then the field's. Either may be missing. */
function both(own: Handler, fromField: Handler): Handler {
  if (!own) return fromField;
  if (!fromField) return own;
  return (event: never) => {
    own(event);
    fromField(event);
  };
}

/**
 * Connects a control to the `Field` around it: id, description, error and required state, and, when a
 * form library registered the field, its name, change and blur handlers and ref.
 * `Input`, `Textarea` and `Select` call this already. Use it to plug a custom control into a field:
 *
 *   const { fieldRef, ...props } = useFieldControl(rest, invalid);
 *   <input ref={useMergedRefs(ref, fieldRef)} {...props} />
 *
 * Outside a `Field` it returns the props unchanged, with `invalid` mapped to `aria-invalid`.
 */
export function useFieldControl<P extends ControlInput, E = Element>(
  props: P,
  invalid?: boolean,
): P & { fieldRef: Ref<E> | undefined } {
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

  // Registration from a form library: its handlers run after the control's own.
  let fieldRef: Ref<E> | undefined;
  if (field.controlProps) {
    const control = field.controlProps;
    if (result.name === undefined) result.name = control.name;
    result.onChange = both(props.onChange, control.onChange);
    result.onBlur = both(props.onBlur, control.onBlur);
    fieldRef = control.ref as Ref<E> | undefined;
  }
  return { ...result, fieldRef };
}
