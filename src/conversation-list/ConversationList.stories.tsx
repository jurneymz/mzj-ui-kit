import { useRef, useState, type ChangeEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '../app-shell/AppShell';
import { Button } from '../button/Button';
import { ConfirmDialog } from '../dialog/ConfirmDialog';
import { FormField } from '../form/field/FormField';
import { Input } from '../form/input/Input';
import { AddIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { ConversationPane } from '../storybook/chat/ConversationPane';
import { ConversationRow, type ConversationAction } from '../storybook/chat/ConversationRow';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import {
  DEMO_TODAY,
  useConversationsDemo,
  type DemoConversation,
} from '../storybook/chat/useConversationsDemo';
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
 * The page beside it is the assistant of the other examples; "New conversation" empties it.
 */
function Example() {
  const t = useStoryText();
  const toast = useToast();
  const { conversationList } = useMessages();
  const demo = useConversationsDemo(t);
  const [pending, setPending] = useState<Pending | null>(null);
  const [title, setTitle] = useState('');
  const list = useRef<HTMLDivElement>(null);

  const handleAction = (action: ConversationAction, conversation: DemoConversation) => {
    setTitle(conversation.title);
    setPending({ action, conversation });
  };
  const handleCancel = () => setPending(null);
  const handleTitle = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value);
  const handleRename = () => {
    if (pending) {
      if (title.trim() !== '') demo.rename(pending.conversation.id, title.trim());
    }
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

  let pageTitle = t('New conversation');
  if (demo.current) pageTitle = demo.current.title;

  const nav = (
    <div className={st.sidebarStack}>
      <div className={st.sidebarAction}>
        <Button variant="outline" icon={<AddIcon />} onClick={demo.startNew}>
          <T>New conversation</T>
        </Button>
      </div>
      <ConversationList ref={list}>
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
      <ConversationPane
        key={demo.currentId}
        title={pageTitle}
        answered={demo.current !== undefined}
      />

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
        // The row and its button are gone after this: the focus goes to the list.
        focusAfterClose={list}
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
