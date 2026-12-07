import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './ConversationList.css';

/**
 * Earlier conversations, to go back to one. Put `ConversationGroup`s inside, and the whole thing in
 * the `nav` of an `AppShell`. It is a group named "Conversations" inside that navigation.
 *
 * It can take the focus from the app (`ref.current.focus()`), not from Tab: after a conversation
 * is deleted its row and its button are gone, and the focus belongs here.
 */
export const ConversationList = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function ConversationList({ className, ...rest }, ref) {
    const { conversationList } = useMessages();
    return (
      <div
        ref={ref}
        tabIndex={-1}
        role="group"
        aria-label={conversationList.label}
        className={cx(s.root, className)}
        {...rest}
      />
    );
  },
);
