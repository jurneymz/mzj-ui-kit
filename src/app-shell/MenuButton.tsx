import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './MenuButton.css';

export interface MenuButtonProps extends ComponentPropsWithoutRef<'button'> {
  icon: ReactNode;
}

/**
 * The DADS hamburger menu button: an icon with a word next to it ("Menu", "Close").
 * DADS shows the word so that nobody has to guess what three lines mean.
 */
export function MenuButton({ icon, className, children, ...rest }: MenuButtonProps) {
  return (
    <button type="button" className={cx(s.root, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
}
