import type { MouseEvent } from 'react';
import { ConversationItem } from '../../conversation-list/ConversationItem';
import { DeleteIcon, EditIcon } from '../../icons';
import { useMessages } from '../../locale/LocaleContext';
import { ActionMenu } from '../../menu/ActionMenu';
import type { DemoConversation } from './useConversationsDemo';

export type ConversationAction = 'rename' | 'delete';

export interface ConversationRowProps {
  conversation: DemoConversation;
  current: boolean;
  onOpen: (id: string) => void;
  onAction: (action: ConversationAction, conversation: DemoConversation) => void;
}

/** One conversation of the example: the link, and a menu with "Rename" and "Delete". */
export function ConversationRow({ conversation, current, onOpen, onAction }: ConversationRowProps) {
  const { conversationList } = useMessages();

  const handleOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onOpen(conversation.id);
  };
  const handleSelect = (id: string) => onAction(id as ConversationAction, conversation);

  const menu = (
    <ActionMenu
      label={conversationList.actions(conversation.title)}
      items={[
        { id: 'rename', label: conversationList.rename, icon: <EditIcon /> },
        { id: 'delete', label: conversationList.delete, icon: <DeleteIcon />, danger: true },
      ]}
      onSelect={handleSelect}
    />
  );

  return (
    <ConversationItem
      href={`#${conversation.id}`}
      current={current}
      actions={menu}
      onClick={handleOpen}
    >
      {conversation.title}
    </ConversationItem>
  );
}
