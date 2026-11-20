import { useContext, useEffect, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../theme/cx';
import * as s from './Field.css';
import { FieldContext } from './FieldContext';

/** Help text placed before the control so it is read before typing. Announced with the control. */
export function FieldDescription({ className, id, ...rest }: ComponentPropsWithoutRef<'p'>) {
  const field = useContext(FieldContext);
  const { register } = field;
  useEffect(() => register('description'), [register]);
  return <p className={cx(s.description, className)} id={id ?? field.descriptionId} {...rest} />;
}
