import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './EmptyState.css';

export interface EmptyStateProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** What is missing, or what this place is for: "No messages yet", "How can I help?". */
  title: ReactNode;
  /** One or two sentences on what to do next. */
  children?: ReactNode;
  /** The way forward: a button, or a few questions to start from. */
  actions?: ReactNode;
}

/**
 * What a list, a table or a conversation shows while it has nothing in it: why it is empty and what
 * to do about it. Plain text at the left, like the rest of the page; no illustration.
 */
export function EmptyState({ title, children, actions, className, ...rest }: EmptyStateProps) {
  return (
    <div className={cx(s.root, className)} {...rest}>
      <p className={s.title}>{title}</p>
      {children && <p className={s.body}>{children}</p>}
      {actions && <div className={s.actions}>{actions}</div>}
    </div>
  );
}
