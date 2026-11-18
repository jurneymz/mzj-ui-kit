import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkGlyph, MailGlyph } from '../share/shareIcons';
import { iconControl } from '../storybook/iconControl';
import { Button } from './Button';

const meta = {
  title: 'Parts/Button',
  component: Button,
  args: { children: 'Save', variant: 'solid', size: 'md' },
  argTypes: {
    icon: iconControl({ Link: <LinkGlyph />, Mail: <MailGlyph /> }),
    variant: { control: 'inline-radio', options: ['solid', 'outline', 'text'] }, size: { control: 'inline-radio', options: ['lg', 'md', 'sm'] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {};
export const Outline: Story = { args: { variant: 'outline' } };
export const Text: Story = { args: { variant: 'text' } };
export const WithIcon: Story = { args: { icon: 'Mail', children: 'Send' } };
export const Busy: Story = { args: { busy: true, children: 'Saving...' } };
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button {...args} size="lg">Large</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="sm">Small</Button>
    </div>
  ),
};
