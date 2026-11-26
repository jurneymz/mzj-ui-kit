import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../avatar/Avatar';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Message } from './Message';
import { MessageList } from './MessageList';

function Example() {
  const t = useStoryText();
  return (
    <div className={st.medium}>
      <MessageList>
        <Message variant="other" author="Sora" avatar={<Avatar name="Sora" />} time="9:02">
          <T>Good morning. Is the draft ready?</T>
        </Message>
        <Message variant="own" author={t('You')} time="9:05">
          <T>Almost. I will send it in ten minutes.</T>
        </Message>
        <Message variant="plain" author={t('Assistant')} avatar={<Avatar name={t('Assistant')} />}>
          <T>
            You can apply online. Prepare an identity document and your bank account details, then
            fill in the form. It takes about 10 minutes.
          </T>
        </Message>
      </MessageList>
    </div>
  );
}

/**
 * The three looks of a message: `other` (left, grey), `own` (right, pale key colour) and `plain`
 * (full width, no bubble) for the long answers of an assistant. `MessageList` holds them.
 */
const meta = {
  title: 'Parts/Chat and AI/Message',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
export const Variants: StoryObj<typeof meta> = {};
