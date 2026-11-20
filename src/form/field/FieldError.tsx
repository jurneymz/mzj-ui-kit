import { useContext, useEffect, type ComponentPropsWithoutRef } from 'react';
import { AttentionFillIcon } from '../../icons';
import { cx } from '../../theme/cx';
import * as s from './Field.css';
import { FieldContext } from './FieldContext';

/** What is wrong and how to fix it. Rendering it marks the control invalid and links the message to it. */
export function FieldError({ className, id, children, ...rest }: ComponentPropsWithoutRef<'p'>) {
  const field = useContext(FieldContext);
  const { register } = field;
  useEffect(() => register('error'), [register]);
  return (
    <p className={cx(s.error, className)} id={id ?? field.errorId} {...rest}>
      <AttentionFillIcon size={16} className={s.errorIcon} />
      <span>{children}</span>
    </p>
  );
}
