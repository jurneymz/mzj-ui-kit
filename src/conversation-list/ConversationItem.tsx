import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import * as nav from '../app-shell/NavList.css';
import { cx } from '../theme/cx';
import * as s from './ConversationList.css';

export interface ConversationItemProps extends ComponentPropsWithoutRef<'a'> {
  /** This is the conversation being shown. */
  current?: boolean;
  /** At the right of the row, usually an `ActionMenu` with "Rename" and "Delete". */
  actions?: ReactNode;
  /** The link component of your router, e.g. `as={Link}` with Next.js. Default: a plain <a>. */
  as?: ElementType;
}

/**
 * One conversation in a `ConversationGroup`: a link with its title, and its actions beside it.
 * The row looks and behaves as a `NavItem`, so the two can share a sidebar.
 */
export function ConversationItem({
  current = false,
  actions,
  as: Link = 'a',
  className,
  children,
  ...rest
}: ConversationItemProps) {
  let row = nav.item.other;
  let ariaCurrent: 'page' | undefined;
  if (current) {
    row = nav.item.current;
    ariaCurrent = 'page';
  }

  return (
    <li className={s.item}>
      <Link className={cx(row, s.link, className)} aria-current={ariaCurrent} {...rest}>
        <span className={s.title}>{children}</span>
      </Link>
      {actions && <div className={s.actions}>{actions}</div>}
    </li>
  );
}
