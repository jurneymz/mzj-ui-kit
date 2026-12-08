import { Banner } from '../../banner/Banner';
import { Button } from '../../button/Button';
import { IconButton } from '../../button/IconButton';
import { CopyIcon, UpdateIcon } from '../../icons';
import { useStoryText } from '../storyLocale';
import { T } from '../T';
import type { AssistantDemoMessage } from './useAssistantDemo';
import { MessageActions } from '../../chat/MessageActions';

export interface AnswerFooterProps {
  message: AssistantDemoMessage;
  onCopy: (message: AssistantDemoMessage) => void;
  onRegenerate: () => void;
}

/** Under an answer: nothing while it is written, an error if it broke off, otherwise two buttons. */
export function AnswerFooter({ message, onCopy, onRegenerate }: AnswerFooterProps) {
  const t = useStoryText();
  const handleCopy = () => onCopy(message);

  if (message.answer.status === 'writing') return null;

  if (message.answer.status === 'failed') {
    return (
      <Banner tone="error" title={<T>The answer could not be written</T>} announce>
        <Button variant="outline" size="sm" onClick={onRegenerate}>
          <T>Try again</T>
        </Button>
      </Banner>
    );
  }

  return (
    <MessageActions>
      <IconButton
        variant="ghost"
        aria-label={t('Copy the answer')}
        icon={<CopyIcon />}
        onClick={handleCopy}
      />
      <IconButton
        variant="ghost"
        aria-label={t('Write the answer again')}
        icon={<UpdateIcon />}
        onClick={onRegenerate}
      />
    </MessageActions>
  );
}
