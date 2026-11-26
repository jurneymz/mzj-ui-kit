import { useState, type ChangeEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '../app-shell/AppShell';
import { Button } from '../button/Button';
import { ConfirmDialog } from '../dialog/ConfirmDialog';
import { EmptyState } from '../empty-state/EmptyState';
import { FormField } from '../form/field/FormField';
import { Input } from '../form/input/Input';
import { AddIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { ConversationRow, type ConversationAction } from '../storybook/ConversationRow';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import {
  DEMO_TODAY,
  useConversationsDemo,
  type DemoConversation,
} from '../storybook/useConversationsDemo';
import { useToast } from '../toast/ToastContext';
import { ToastProvider } from '../toast/ToastProvider';
import { ConversationGroup } from './ConversationGroup';
import { ConversationList } from './ConversationList';
import { groupConversations } from './conversationGroups';

interface Pending {
  action: ConversationAction;
  conversation: DemoConversation;
}

/**
 * Earlier conversations in the sidebar of `AppShell`, grouped by `groupConversations`. Each row has
 * an `ActionMenu`: "Rename" asks for the new title, "Delete" asks first (`ConfirmDialog`). The list
 * keeps nothing itself: which one is current, and what the menu does, belong to the app.
 */
function Example() {
  const t = useStoryText();
  const toast = useToast();
  const { conversationList } = useMessages();
  const demo = useConversationsDemo(t);
  const [pending, setPending] = useState<Pending | null>(null);
  const [title, setTitle] = useState('');

  const handleAction = (action: ConversationAction, conversation: DemoConversation) => {
    setTitle(conversation.title);
    setPending({ action, conversation });
  };
  const handleCancel = () => setPending(null);
  const handleTitle = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value);
  const handleRename = () => {
    if (pending && title.trim() !== '') demo.rename(pending.conversation.id, title.trim());
    setPending(null);
  };
  const handleDelete = () => {
    if (pending) demo.remove(pending.conversation.id);
    setPending(null);
    toast({ message: t('Conversation deleted.') });
  };

  const groups = groupConversations(demo.conversations, DEMO_TODAY);
  const renaming = pending !== null && pending.action === 'rename';
  const deleting = pending !== null && pending.action === 'delete';

  let pageTitle = t('No conversation selected');
  if (demo.current) pageTitle = demo.current.title;

  const nav = (
    <div className={st.sidebarStack}>
      <div className={st.sidebarAction}>
        <Button variant="outline" size="sm" icon={<AddIcon />} onClick={demo.startNew}>
          <T>New conversation</T>
        </Button>
      </div>
      <ConversationList>
        {groups.map((group) => (
          <ConversationGroup key={group.period} period={group.period}>
            {group.items.map((conversation) => (
              <ConversationRow
                key={conversation.id}
                conversation={conversation}
                current={conversation.id === demo.currentId}
                onOpen={demo.select}
                onAction={handleAction}
              />
            ))}
          </ConversationGroup>
        ))}
      </ConversationList>
    </div>
  );

  return (
    <AppShell title={<T>Application Desk</T>} nav={nav}>
      <div className={st.page}>
        <h1 className={st.pageTitle}>{pageTitle}</h1>
        {!demo.current && (
          <EmptyState title={<T>No conversation selected</T>}>
            <T>Choose a conversation, or start a new one.</T>
          </EmptyState>
        )}
      </div>

      <ConfirmDialog
        open={renaming}
        title={<T>Rename the conversation</T>}
        confirmLabel={<T>Save</T>}
        onConfirm={handleRename}
        onCancel={handleCancel}
      >
        <FormField label={<T>Title</T>}>
          <Input value={title} onChange={handleTitle} />
        </FormField>
      </ConfirmDialog>
      <ConfirmDialog
        open={deleting}
        title={<T>Delete this conversation?</T>}
        description={<T>It cannot be restored.</T>}
        confirmLabel={conversationList.delete}
        onConfirm={handleDelete}
        onCancel={handleCancel}
      />
    </AppShell>
  );
}

const meta = {
  title: 'Examples/Chat and AI/Conversation list',
  component: Example,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
