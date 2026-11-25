import { Avatar } from '../avatar/Avatar';
import { Message } from '../chat/Message';
import { ChatBubbleIcon } from '../icons';
import { Spinner } from '../spinner/Spinner';
import { AnswerFooter, type AnswerFooterProps } from './AnswerFooter';
import { AnswerPartView } from './AnswerPartView';
import { useStoryText } from './storyLocale';
import type { AssistantDemoMessage } from './useAssistantDemo';

/**
 * Nothing of the answer has arrived yet: the only moment a spinner is shown.
 * Once text is arriving, the text itself shows that the assistant is at work (and so does the Stop
 * button); a running tool shows its own spinner.
 */
function isWaiting(message: AssistantDemoMessage) {
  return !message.done && message.parts.length === 0;
}

/**
 * One turn of the assistant conversation: the person's question in a bubble at the right, or the
 * assistant's answer at full width, its pieces in the order they appeared.
 */
export function AssistantTurn({ message, onCopy, onRegenerate }: AnswerFooterProps) {
  const t = useStoryText();

  if (message.role === 'user') {
    return (
      <Message variant="own" author={t('You')}>
        {message.text}
      </Message>
    );
  }

  return (
    <Message
      variant="plain"
      author={t('Assistant')}
      avatar={<Avatar name={t('Assistant')} icon={<ChatBubbleIcon size={16} />} />}
      footer={<AnswerFooter message={message} onCopy={onCopy} onRegenerate={onRegenerate} />}
    >
      {message.parts.map((part, index) => (
        // Pieces are only ever added at the end, so the position is a safe key.
        <AnswerPartView key={index} part={part} />
      ))}
      {isWaiting(message) && <Spinner size="sm" label={t('Writing the answer')} />}
    </Message>
  );
}
