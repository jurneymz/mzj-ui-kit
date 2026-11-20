import { useContext, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../theme/cx';
import * as s from './Field.css';
import { FieldContext } from './FieldContext';

export interface FieldLabelProps extends ComponentPropsWithoutRef<'label'> {
  /** lg 18px, md 16px (default), sm 14px. */
  size?: 'lg' | 'md' | 'sm';
}

/** The visible label. Points at the control of the surrounding `Field`. */
export function FieldLabel({
  size = 'md',
  className,
  htmlFor,
  children,
  ...rest
}: FieldLabelProps) {
  const field = useContext(FieldContext);
  return (
    <label className={cx(s.label[size], className)} htmlFor={htmlFor ?? field.controlId} {...rest}>
      {children}
    </label>
  );
}
