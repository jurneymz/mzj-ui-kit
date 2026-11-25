import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../avatar/Avatar';
import { Banner } from '../banner/Banner';
import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { ChatBubbleIcon, CopyIcon, UpdateIcon } from '../icons';
import { Spinner } from '../spinner/Spinner';
import type { StoryText } from '../storybook/storyDictionary';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import {
  useAssistantDemo,
  type AssistantDemoMessage,
  type AssistantDemoOptions,
} from '../storybook/useAssistantDemo';
import { useToast } from '../toast/ToastContext';
import { ToastProvider } from '../toast/ToastProvider';
import { Composer } from './Composer';
import { Message } from './Message';
import { MessageList } from './MessageList';
import { ToolCall } from './ToolCall';

const suggestions: StoryText[] = [
  'How do I apply?',
  'What documents do I need?',
  'How long does it take?',
];

/**
 * An assistant, put together from the same parts as the chat. What differs: answers use the `plain`
 * message (full width, no bubble), the Send button becomes Stop while an answer is being written,
 * a `ToolCall` shows what the assistant looked up before answering, and a finished answer can be
 * copied or asked for again.
 */
function AssistantExample(options: AssistantDemoOptions) {
  const t = useStoryText();
  const toast = useToast();
  const assistant = useAssistantDemo(t, options);
  const bot = <Avatar name={t('Assistant')} icon={<ChatBubbleIcon size={16} />} />;

  const handleCopy = (text: string) => {
    void navigator.clipboard?.writeText(text);
    toast({ message: t('Copied.') });
  };

  /** What goes under an answer: nothing while it is written, an error, or the two buttons. */
  const footerOf = (message: AssistantDemoMessage) => {
    if (!message.done) return undefined;
    if (message.failed) {
      return (
        <Banner tone="error" title={<T>The answer could not be written</T>} announce>
          <Button variant="outline" size="sm" onClick={assistant.regenerate}>
            <T>Try again</T>
          </Button>
        </Banner>
      );
    }
    return (
      <>
        <IconButton
          variant="ghost"
          aria-label={t('Copy the answer')}
          icon={<CopyIcon />}
          onClick={() => handleCopy(message.text)}
        />
        <IconButton
          variant="ghost"
          aria-label={t('Write the answer again')}
          icon={<UpdateIcon />}
          onClick={assistant.regenerate}
        />
      </>
    );
  };

  return (
    <div className={st.assistantPage}>
      <h1 className={st.pageTitle}>
        <T>Application guide</T>
      </h1>
      {assistant.messages.length === 0 && (
        <div className={st.buttons}>
          {suggestions.map((question) => (
            <Button
              key={question}
              variant="outline"
              size="sm"
              onClick={() => assistant.ask(t(question))}
            >
              {t(question)}
            </Button>
          ))}
        </div>
      )}
      <MessageList>
        {assistant.messages.map((message) =>
          message.role === 'user' ? (
            <Message key={message.id} variant="own" author={t('You')}>
              {message.text}
            </Message>
          ) : (
            <Message
              key={message.id}
              variant="plain"
              author={t('Assistant')}
              avatar={bot}
              footer={footerOf(message)}
            >
              {message.tool && (
                <ToolCall name={t('Searching the application guide')} status={message.tool}>
                  {t('Query: how to apply. 3 pages found.')}
                </ToolCall>
              )}
              {message.text}
              {message.tool === 'done' && !message.done && (
                <Spinner size="sm" label={t('Writing the answer')} />
              )}
            </Message>
          ),
        )}
      </MessageList>
      <Composer
        onSend={assistant.ask}
        busy={assistant.busy}
        onStop={assistant.stop}
        label={t('Ask a question')}
      />
    </div>
  );
}

const meta = {
  title: 'Examples/Assistant',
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

export const Empty: Story = {};
export const Answered: Story = { args: { answered: true } };
export const Failed: Story = { args: { answered: true, failing: true } };
