import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../avatar/Avatar';
import { Badge } from '../badge/Badge';
import { Message } from '../chat/Message';
import { MessageList } from '../chat/MessageList';
import { ToolCall } from '../chat/ToolCall';
import { ChatBubbleIcon } from '../icons';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { CitationMark } from './CitationMark';
import { Highlight } from './Highlight';
import { SourceCard } from './SourceCard';
import { SourceList } from './SourceList';
import { TextDiff } from './TextDiff';

/**
 * An answer that shows where it comes from, put together from general parts: `ToolCall` for the
 * search, `CitationMark`s in the text, `TextDiff` for a suggested correction, and a `SourceList` of
 * `SourceCard`s with their `Score`. Press a mark to jump to its source.
 */
function AnswerWithSources() {
  const t = useStoryText();
  return (
    <div className={st.medium}>
      <MessageList>
        <Message variant="own" author={t('You')}>
          <T>Please check this sentence of my application.</T>
        </Message>
        <Message
          variant="plain"
          author={t('Assistant')}
          avatar={<Avatar name={t('Assistant')} icon={<ChatBubbleIcon size={16} />} />}
        >
          <ToolCall name={t('Searching for similar documents')} status="done">
            {t('3 documents found.')}
          </ToolCall>
          <p className={st.answerText}>
            <T>The guide asks for the deadline as a date.</T>
            <CitationMark index={1} href="#source-1" />
            <T>The fee should be stated as well.</T>
            <CitationMark index={2} href="#source-2" />
          </p>
          <Badge tone="info">
            <T>Suggested correction</T>
          </Badge>
          <TextDiff
            before={t('Please submit the form until Friday.')}
            after={t('Please submit the form by Friday, 14 March.')}
          />
          <SourceList>
            <SourceCard
              id="source-1"
              index={1}
              title={<T>Application guide</T>}
              href="#guide"
              meta={<T>Page 12</T>}
              score={0.92}
            >
              <Highlight>
                <T>Write the deadline as a date.</T>
              </Highlight>{' '}
              <T>Applications are accepted online.</T>
            </SourceCard>
            <SourceCard id="source-2" index={2} title={<T>Fee table</T>} score={0.71}>
              <T>The fee for a standard application is 300 yen.</T>
            </SourceCard>
          </SourceList>
        </Message>
      </MessageList>
    </div>
  );
}

const meta = {
  title: 'Examples/Chat and AI/Answer with sources',
  component: AnswerWithSources,
} satisfies Meta<typeof AnswerWithSources>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
