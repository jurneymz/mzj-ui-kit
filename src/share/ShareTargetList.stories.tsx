import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatGlyph, MailGlyph, MessageGlyph, NetworkGlyph, PostGlyph } from './shareIcons';
import { ShareTargetList } from './ShareTargetList';

const meta = {
  title: 'Parts/ShareTargetList',
  component: ShareTargetList,
  args: {
    heading: 'Share to',
    targets: [
      { id: 'email', label: 'Email', href: 'mailto:', icon: <MailGlyph /> },
      { id: 'message', label: 'Message', href: 'sms:', icon: <MessageGlyph /> },
      { id: 'network', label: 'Network', href: 'https://example.com/share', icon: <NetworkGlyph /> },
      { id: 'post', label: 'Post', href: 'https://example.com/post', icon: <PostGlyph /> },
      { id: 'chat', label: 'Chat', href: 'https://example.com/chat', icon: <ChatGlyph /> },
    ],
  },
  // Each target carries an icon element, so the list is not editable as raw data.
  argTypes: { targets: { control: false } },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
} satisfies Meta<typeof ShareTargetList>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
