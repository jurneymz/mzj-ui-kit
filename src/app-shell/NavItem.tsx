import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './NavList.css';

export interface NavItemProps extends ComponentPropsWithoutRef<'a'> {
  /** Shown before the label. */
  icon?: ReactNode;
  /** This is the page being shown. It is highlighted, and screen readers say "current page". */
  current?: boolean;
  /**
   * The link component of your router, e.g. `as={Link}` with Next.js. Default: a plain <a>.
   * It receives the same props as an <a>.
   */
  as?: ElementType;
}

/** One destination in a `NavList`. */
export function NavItem({
  icon,
  current = false,
  as: Link = 'a',
  className,
  children,
  ...rest
}: NavItemProps) {
  return (
    <li>
      <Link
        className={cx(current ? s.item.current : s.item.other, className)}
        aria-current={current ? 'page' : undefined}
        {...rest}
      >
        {icon}
        <span className={s.label}>{children}</span>
      </Link>
    </li>
  );
}
