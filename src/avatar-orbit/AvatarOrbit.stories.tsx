import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkGlyph, MailGlyph, MessageGlyph } from '../share/shareIcons';
import { iconArg } from '../storybook/iconControl';
import { vars } from '../theme/tokens.css';
import { AvatarOrbit } from './AvatarOrbit';

const icon = iconArg('icon', { Link: <LinkGlyph />, Mail: <MailGlyph />, Message: <MessageGlyph /> });

const meta = {
  title: 'Parts/AvatarOrbit',
  component: AvatarOrbit,
  argTypes: { ...icon.argTypes },
  args: { icon: 'Link', avatars: ['AR', 'MK', 'JS', 'TN'] },
  decorators: [icon.decorator, (Story) => <div style={{ maxWidth: 404, background: vars.color.surfaceSubtle, borderRadius: 16, overflow: 'hidden' }}><Story /></div>],
} satisfies Meta<typeof AvatarOrbit>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
