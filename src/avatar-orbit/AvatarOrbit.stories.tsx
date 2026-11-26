import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatBubbleIcon, InboxIcon, LinkIcon } from '../icons';
import { iconArg } from '../storybook/iconControl';
import { vars } from '../theme/tokens.css';
import { AvatarOrbit } from './AvatarOrbit';
import * as st from '../storybook/story.css';

const icon = iconArg('icon', {
  Link: <LinkIcon />,
  Inbox: <InboxIcon />,
  Chat: <ChatBubbleIcon />,
});

const meta = {
  title: 'Parts/Data/AvatarOrbit',
  component: AvatarOrbit,
  argTypes: { ...icon.argTypes },
  args: { icon: 'Link', avatars: ['AR', 'MK', 'JS', 'TN'] },
  decorators: [
    icon.decorator,
    (Story) => (
      <div className={st.panel}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AvatarOrbit>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
