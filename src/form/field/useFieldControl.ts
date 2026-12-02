import { useContext } from 'react';
import { joinIds } from '../../theme/refs';
import { FieldContext, type ControlHandler } from './FieldContext';

/** The props of a control that a field can fill in or add to. */
interface ControlInput {
  id?: string;
  name?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
  'aria-required'?: boolean | 'true' | 'false';
  onChange?: ControlHandler;
  onBlur?: ControlHandler;
}

/** One handler that calls the control's own handler, then the field's. Either may be missing. */
function callBoth(own?: ControlHandler, fromField?: ControlHandler): ControlHandler | undefined {
  if (!own) return fromField;
  if (!fromField) return own;
  return (event) => {
    own(event);
    fromField(event);
  };
}

/**
 * Connects a control to the `Field` around it.
 *
 * It fills in what the control did not set itself: the id the label points at, the description and
 * error to read out, and the invalid and required state. When a form library registered the field
 * (see `controlProps` on `Field`), it also adds the name, the change and blur handlers, and a ref.
 *
 * `Input`, `Textarea` and `Select` call this already. To plug in a control of your own:
 *
 *   const { fieldRef, ...props } = useFieldControl(rest, invalid);
 *   const ref = useMergedRefs(forwardedRef, fieldRef);
 *   return <input ref={ref} {...props} />;
 *
 * Outside a `Field` the props come back unchanged, with `invalid` turned into `aria-invalid`.
 */
export function useFieldControl<Props extends ControlInput>(props: Props, invalid?: boolean) {
  const field = useContext(FieldContext);
  const result = { ...props };

  // The control's own `invalid` prop wins; otherwise the field decides.
  const isInvalid = invalid ?? field.invalid;

  // Accessibility wiring. Anything the caller set explicitly is kept.
  if (result.id === undefined) result.id = field.controlId;
  if (result['aria-invalid'] === undefined) {
    if (isInvalid) result['aria-invalid'] = true;
  }
  if (result['aria-required'] === undefined) {
    if (field.required) result['aria-required'] = true;
  }
  result['aria-describedby'] = joinIds(
    props['aria-describedby'],
    field.has.description && field.descriptionId,
    field.has.error && isInvalid && field.errorId,
  );

  // Registration from a form library, if there is one.
  const { controlProps } = field;
  if (controlProps) {
    if (result.name === undefined) result.name = controlProps.name;
    result.onChange = callBoth(props.onChange, controlProps.onChange);
    result.onBlur = callBoth(props.onBlur, controlProps.onBlur);
  }

  return { ...result, fieldRef: controlProps?.ref };
}
