import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../../theme/cx';
import * as s from './Field.css';
import { useMessages } from '../../locale/LocaleContext';

export interface RequiredMarkProps extends ComponentPropsWithoutRef<'span'> {
  /** Shown as text, never as an asterisk or colour alone. */
  children?: ReactNode;
}

/** "Required" written out next to a label or legend. The word comes from the locale unless you pass your own. */
export function RequiredMark({ className, children, ...rest }: RequiredMarkProps) {
  const messages = useMessages();
  return (
    <span className={cx(s.required, className)} {...rest}>
      {children ?? messages.field.required}
    </span>
  );
}
