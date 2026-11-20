import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../../theme/cx';
import * as s from './Field.css';

export interface RequiredMarkProps extends ComponentPropsWithoutRef<'span'> {
  /** Shown as text, never as an asterisk or colour alone. */
  children?: ReactNode;
}

/** "Required" written out next to a label or legend. */
export function RequiredMark({ className, children = 'Required', ...rest }: RequiredMarkProps) {
  return (
    <span className={cx(s.required, className)} {...rest}>
      {children}
    </span>
  );
}
