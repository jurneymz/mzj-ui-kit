import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkGlyph, MailGlyph, MessageGlyph } from '../share/shareIcons';
import { iconControl } from '../storybook/iconControl';
import { vars } from '../theme/tokens.css';
import { AvatarOrbit } from './AvatarOrbit';

const meta = {
  title: 'Parts/AvatarOrbit',
  component: AvatarOrbit,
  argTypes: { icon: iconControl({ Link: <LinkGlyph />, Mail: <MailGlyph />, Message: <MessageGlyph /> }) },
  args: { icon: 'Link', avatars: ['AR', 'MK', 'JS', 'TN'] },
  decorators: [(Story) => <div style={{ maxWidth: 404, background: vars.color.surfaceSubtle, borderRadius: 16, overflow: 'hidden' }}><Story /></div>],
} satisfies Meta<typeof AvatarOrbit>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
