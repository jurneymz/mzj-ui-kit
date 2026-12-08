import { useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AssistantTurn } from '../storybook/chat/AssistantTurn';
import { useStoryText } from '../storybook/storyLocale';
import { ModelChoice } from '../storybook/chat/ModelChoice';
import { Suggestions } from '../storybook/chat/Suggestions';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import {
  textOf,
  useAssistantDemo,
  type AssistantDemoMessage,
  type AssistantDemoOptions,
} from '../storybook/chat/useAssistantDemo';
import { useToast } from '../toast/ToastContext';
import { ToastProvider } from '../toast/ToastProvider';
import { ChatLayout } from './ChatLayout';
import { Composer } from './Composer';
import { MessageList } from './MessageList';

/**
 * An assistant, put together from the same parts as the chat. What differs: answers use the `plain`
 * message (full width, no bubble), the Send button becomes Stop while an answer is being written,
 * and a finished answer can be copied or asked for again.
 *
 * Two versions: without tools the assistant only writes. With tools, each step appears in the order
 * it happens: a `ToolCall` that runs and finishes, a sentence, the next `ToolCall`, then the answer.
 */
interface AssistantExampleProps extends AssistantDemoOptions {
  /** Above the composer: which model answers and whether it may search. With a limit on the length. */
  modelChoice?: boolean;
}

function AssistantExample({ modelChoice = false, ...options }: AssistantExampleProps) {
  const t = useStoryText();
  const toast = useToast();
  const assistant = useAssistantDemo(t, options);

  // The same function from one render to the next: a turn that gets it is a `memo` component,
  // and is not drawn again while another answer is written.
  const handleCopy = useCallback(
    (message: AssistantDemoMessage) => {
      void navigator.clipboard?.writeText(textOf(message));
      toast({ message: t('Copied.') });
    },
    [toast, t],
  );

  let choice;
  let maxLength;
  if (modelChoice) {
    choice = <ModelChoice />;
    maxLength = 500;
  }

  const composer = (
    <Composer
      attachments={choice}
      maxLength={maxLength}
      onSend={assistant.ask}
      busy={assistant.busy}
      onStop={assistant.stop}
      label={t('Ask a question')}
    />
  );

  return (
    <div className={st.assistantPage}>
      <ChatLayout title={<T>Application guide</T>} composer={composer}>
        {assistant.messages.length === 0 && <Suggestions onAsk={assistant.ask} />}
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
      </ChatLayout>
    </div>
  );
}

const meta = {
  title: 'Examples/Chat and AI/Assistant',
  component: AssistantExample,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof AssistantExample>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The assistant only writes. */
export const WithoutTools: Story = {};
/** Ask something: the tool calls and the sentences appear one after another. */
export const WithTools: Story = { args: { tools: true } };
/** `Select` and `Switch` above the composer, and a count of characters under it. */
export const WithModelChoice: Story = { args: { tools: true, modelChoice: true } };
export const Answered: Story = { args: { tools: true, answered: true } };
export const Failed: Story = { args: { tools: true, answered: true, failing: true } };
