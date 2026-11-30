import type { ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './ChatLayout.css';

export interface ChatLayoutProps {
  /** The name of the conversation, as the heading of the page. */
  title?: ReactNode;
  /** A `MessageList`, and anything above it: suggestions, an `EmptyState`. */
  children: ReactNode;
  /** The `Composer`. It stays at the bottom. */
  composer: ReactNode;
  className?: string;
}

/**
 * The page of a conversation: title, messages, composer, in one centred column of a steady width.
 * It fills the window (under the header band, inside `AppShell`), and only the messages scroll.
 */
export function ChatLayout({ title, children, composer, className }: ChatLayoutProps) {
  return (
    <div className={cx(s.root, className)}>
      <h1 className={s.title}>{title}</h1>
      <div className={s.body}>{children}</div>
      <div>{composer}</div>
    </div>
  );
}
