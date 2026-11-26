import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatBubbleIcon } from '../icons';
import * as st from '../storybook/story.css';
import { Avatar } from './Avatar';

/** A round mark for a person or a service. Always put the name next to it as text. */
const meta = {
  title: 'Parts/Data/Avatar',
  component: Avatar,
  args: { name: 'Hana Tanaka' },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Initial: Story = {};
export const Icon: Story = { args: { name: 'Assistant', icon: <ChatBubbleIcon size={16} /> } };
export const Sizes: Story = {
  render: () => (
    <div className={st.buttons}>
      <Avatar name="Hana Tanaka" size="sm" />
      <Avatar name="Hana Tanaka" size="md" />
      <Avatar name="Hana Tanaka" size="lg" />
    </div>
  ),
};
