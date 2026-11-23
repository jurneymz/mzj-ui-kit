import type { Meta, StoryObj } from '@storybook/react-vite';
import { DownloadIcon, InboxIcon, NewWindowIcon } from '../icons';
import { iconArg } from '../storybook/iconControl';
import { Button } from './Button';
import { T } from '../storybook/T';

const icon = iconArg('icon', {
  Inbox: <InboxIcon size={16} />,
  Download: <DownloadIcon size={16} />,
  NewWindow: <NewWindowIcon size={16} />,
});

const meta = {
  title: 'Parts/Button',
  component: Button,
  decorators: [icon.decorator],
  args: { children: 'Save', variant: 'solid', size: 'md' },
  argTypes: {
    ...icon.argTypes,
    variant: { control: 'inline-radio', options: ['solid', 'outline', 'text'] },
    size: { control: 'inline-radio', options: ['lg', 'md', 'sm'] },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {};
export const Outline: Story = { args: { variant: 'outline' } };
export const Text: Story = { args: { variant: 'text' } };
export const WithIcon: Story = { args: { icon: 'Download', children: 'Download' } };
export const Busy: Story = { args: { busy: true, children: 'Saving...' } };
/** The native `disabled` attribute and `busy` look the same. Only `busy` stays reachable by keyboard. */
export const Disabled: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Button {...args} disabled>
        <T>Solid</T>
      </Button>
      <Button {...args} variant="outline" disabled>
        <T>Outline</T>
      </Button>
      <Button {...args} variant="text" disabled>
        <T>Text</T>
      </Button>
      <Button {...args} variant="outline" busy>
        <T>Busy</T>
      </Button>
    </div>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button {...args} size="lg">
        <T>Large</T>
      </Button>
      <Button {...args} size="md">
        <T>Medium</T>
      </Button>
      <Button {...args} size="sm">
        <T>Small</T>
      </Button>
    </div>
  ),
};
