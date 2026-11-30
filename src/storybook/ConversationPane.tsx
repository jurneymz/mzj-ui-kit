import { ChatLayout } from '../chat/ChatLayout';
import { Composer } from '../chat/Composer';
import { MessageList } from '../chat/MessageList';
import { EmptyState } from '../empty-state/EmptyState';
import { AssistantTurn } from './AssistantTurn';
import { useStoryText } from './storyLocale';
import { T } from './T';
import { textOf, useAssistantDemo, type AssistantDemoMessage } from './useAssistantDemo';

export interface ConversationPaneProps {
  title: string;
  /** An earlier conversation, shown with its question and answer. Without it: a new, empty one. */
  answered: boolean;
}

/** The conversation beside the list: the messages and the composer of the assistant example. */
export function ConversationPane({ title, answered }: ConversationPaneProps) {
  const t = useStoryText();
  const assistant = useAssistantDemo(t, { tools: true, answered });

  const handleCopy = (message: AssistantDemoMessage) => {
    void navigator.clipboard?.writeText(textOf(message));
  };

  // A new conversation has nothing to list yet: it says what this place is for instead.
  let body = (
    <MessageList>
      {assistant.messages.map((message) => (
        <AssistantTurn
          key={message.id}
          message={message}
          onCopy={handleCopy}
          onRegenerate={assistant.regenerate}
        />
      ))}
    </MessageList>
  );
  if (assistant.messages.length === 0) {
    body = (
      <EmptyState title={<T>How can I help?</T>}>
        <T>Ask a question about your application.</T>
      </EmptyState>
    );
  }

  const composer = (
    <Composer
      onSend={assistant.ask}
      busy={assistant.busy}
      onStop={assistant.stop}
      label={t('Ask a question')}
    />
  );

  return (
    <ChatLayout title={title} composer={composer}>
      {body}
    </ChatLayout>
  );
}
