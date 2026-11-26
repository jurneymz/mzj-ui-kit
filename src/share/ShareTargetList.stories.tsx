import type { Meta, StoryObj } from '@storybook/react-vite';
import { CampaignIcon, ChatBubbleIcon, ForumIcon, HubIcon, InboxIcon } from '../icons';
import { ShareTargetList } from './ShareTargetList';
import * as st from '../storybook/story.css';

const meta = {
  title: 'Parts/Data/ShareTargetList',
  component: ShareTargetList,
  args: {
    heading: 'Share to',
    targets: [
      { id: 'email', label: 'Email', href: 'mailto:', icon: <InboxIcon /> },
      { id: 'message', label: 'Message', href: 'sms:', icon: <ChatBubbleIcon /> },
      { id: 'network', label: 'Network', href: 'https://example.com/share', icon: <HubIcon /> },
      { id: 'post', label: 'Post', href: 'https://example.com/post', icon: <CampaignIcon /> },
      { id: 'chat', label: 'Chat', href: 'https://example.com/chat', icon: <ForumIcon /> },
    ],
  },
  // Each target carries an icon element, so the list is not editable as raw data.
  argTypes: { targets: { control: false } },
  decorators: [
    (Story) => (
      <div className={st.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ShareTargetList>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
