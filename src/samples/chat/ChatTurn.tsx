import { Avatar } from '@/avatar/Avatar';
import { Message } from '@/chat/Message';
import type { StoryText } from '@/storybook/storyDictionary';
import { useStoryText } from '@/storybook/storyLocale';
import type { ChatDemoMessage } from './useChatDemo';

/** The other person in the made-up conversation. */
const OTHER = 'Sora';

export interface ChatTurnProps {
  message: ChatDemoMessage;
}

/** One message of the chat story: mine in a bubble at the right, the other person's at the left. */
export function ChatTurn({ message }: ChatTurnProps) {
  const t = useStoryText();

  // A line written for the story is translated; what was typed is shown as it is.
  let text = message.text;
  if (message.canned) text = t(message.text as StoryText);

  const files = message.files.join(', ');

  if (message.mine) {
    return (
      <Message variant="own" author={t('You')} time={message.time} footer={files}>
        {text}
      </Message>
    );
  }

  return (
    <Message
      variant="other"
      author={OTHER}
      avatar={<Avatar name={OTHER} />}
      time={message.time}
      footer={files}
    >
      {text}
    </Message>
  );
}
