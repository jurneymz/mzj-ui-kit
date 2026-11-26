import type { ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './ConversationList.css';

/**
 * Earlier conversations, to go back to one. Put `ConversationGroup`s inside, and the whole thing in
 * the `nav` of an `AppShell`. It is a group named "Conversations" inside that navigation.
 */
export function ConversationList({ className, ...rest }: ComponentPropsWithoutRef<'div'>) {
  const { conversationList } = useMessages();
  return (
    <div
      role="group"
      aria-label={conversationList.label}
      className={cx(s.root, className)}
      {...rest}
    />
  );
}
