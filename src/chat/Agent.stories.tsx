import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../avatar/Avatar';
import { Disclosure } from '../disclosure/Disclosure';
import { ChatBubbleIcon } from '../icons';
import { CodeBlock } from '../prose/CodeBlock';
import { Prose } from '../prose/Prose';
import { SendEmailApproval } from '../storybook/chat/SendEmailApproval';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { AnswerRating } from './AnswerRating';
import { ChatLayout } from './ChatLayout';
import { Composer } from './Composer';
import { Message } from './Message';
import { MessageList } from './MessageList';
import { ToolCall } from './ToolCall';

const noop = () => undefined;

/**
 * An agent's turn, put together from general parts: `Disclosure` for the reasoning and for several
 * tool calls folded into one line, `Prose` and `CodeBlock` for the answer, `ApprovalRequest` before
 * an action that cannot be taken back, and `AnswerRating` at the end. `ChatLayout` is the page.
 */
function AgentExample() {
  const t = useStoryText();
  const composer = <Composer onSend={noop} label={t('Ask a question')} />;

  return (
    <div className={st.assistantPage}>
      <ChatLayout title={<T>Application guide</T>} composer={composer}>
        <MessageList>
          <Message variant="own" author={t('You')}>
            <T>Tell the applicant that we received the application.</T>
          </Message>
          <Message
            variant="plain"
            author={t('Assistant')}
            avatar={<Avatar name={t('Assistant')} icon={<ChatBubbleIcon size={16} />} />}
            footer={<AnswerRating onRate={noop} />}
          >
            <Disclosure summary={<T>How the answer was worked out</T>}>
              <T>
                The applicant is A-1024. The address is in the application. The text follows the
                guide.
              </T>
            </Disclosure>
            <Disclosure summary={<T>3 tools used</T>}>
              <ToolCall name={t('Checking your application status')} status="done" />
              <ToolCall name={t('Searching the application guide')} status="done">
                {t('Query: how to apply. 3 pages found.')}
              </ToolCall>
              <ToolCall name={t('Writing the email')} status="done" />
            </Disclosure>
            <Prose>
              <p>
                <T>I wrote the email. It says two things:</T>
              </p>
              <ul>
                <li>
                  <T>The application was received.</T>
                </li>
                <li>
                  <T>We will reply within 3 business days.</T>
                </li>
              </ul>
            </Prose>
            <CodeBlock
              language={t('Query used')}
              code={"SELECT email FROM applications WHERE id = 'A-1024';"}
            />
            <SendEmailApproval />
          </Message>
        </MessageList>
      </ChatLayout>
    </div>
  );
}

const meta = {
  title: 'Examples/Chat and AI/Agent',
  component: AgentExample,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AgentExample>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
