import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './ActionBar.css';

export interface ActionBarProps extends ComponentPropsWithoutRef<'div'> {
  /** Where things stand, at the left: a `ProgressCount`, a sentence. */
  children?: ReactNode;
  /** The button that finishes the page, at the right. One `solid` button, with others before it if needed. */
  action: ReactNode;
}

/**
 * A bar that stays at the bottom of the window: how far the work is, and the button that
 * finishes it. For a page that is worked through from top to bottom (a review, a long form).
 * Put it last in the page.
 *
 * While the button cannot be used yet, mark it `aria-disabled` and let its text say what is
 * left to do ("3 required items left"): a grey button that does not say why is a dead end.
 */
export function ActionBar({ children, action, className, ...rest }: ActionBarProps) {
  return (
    <div className={cx(s.root, className)} {...rest}>
      <div className={s.status}>{children}</div>
      <div className={s.action}>{action}</div>
    </div>
  );
}
