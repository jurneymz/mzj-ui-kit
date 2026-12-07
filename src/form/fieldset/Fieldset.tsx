import { FieldsetBase, type FieldsetProps } from './FieldsetBase';

/** A group of checkboxes or related controls under one question. Uses `<fieldset>` and `<legend>`. */
export function Fieldset(props: FieldsetProps) {
  return <FieldsetBase {...props} />;
}
