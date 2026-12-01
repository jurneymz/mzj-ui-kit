import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { Composer } from './Composer';

/**
 * Where a message is written. Enter sends, Shift+Enter starts a new line. The box grows with the
 * text. With `busy` and `onStop`, the Send button becomes Stop.
 */
const meta = {
  title: 'Parts/Chat and AI/Composer',
  component: Composer,
  args: { onSend: () => undefined },
  decorators: [
    (Story) => (
      <div className={st.medium}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Composer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Writing: Story = { args: { defaultValue: 'First line\nsecond line' } };
/** With `maxLength`: a count under the box, and a message that is too long cannot be sent. */
export const WithLimit: Story = { args: { maxLength: 40, defaultValue: 'How do I apply online?' } };
export const OverTheLimit: Story = {
  args: { maxLength: 40, defaultValue: 'Please tell me every step of the online application.' },
};
export const Busy: Story = { args: { busy: true, onStop: () => undefined } };
