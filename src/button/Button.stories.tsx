import type { Meta, StoryObj } from '@storybook/react-vite';
import { DownloadIcon, InboxIcon, NewWindowIcon } from '../icons';
import { iconArg } from '../storybook/iconControl';
import { BusySubmit } from '../storybook/forms/BusySubmit';
import { MarkedDisabled } from '../storybook/forms/MarkedDisabled';
import { Button } from './Button';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';

const icon = iconArg('icon', {
  Inbox: <InboxIcon />,
  Download: <DownloadIcon />,
  NewWindow: <NewWindowIcon />,
});

const meta = {
  title: 'Parts/Actions/Button',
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
/**
 * A busy button of a form does not send the form again: press it, then press it once more, or
 * press Enter on it. The count stays at 1.
 */
export const BusyInAForm: Story = { render: () => <BusySubmit /> };
/**
 * `aria-disabled` on a button, an icon button or a switch: it keeps the focus and does nothing
 * when pressed, like `busy`. (`aria-disabled="false"`, on the checkbox, switches nothing off.)
 */
export const MarkedAsDisabled: Story = { render: () => <MarkedDisabled /> };
/** The native `disabled` attribute and `busy` look the same. Only `busy` stays reachable by keyboard. */
export const Disabled: Story = {
  render: (args) => (
    <div className={st.buttons}>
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
    <div className={st.buttonsCentered}>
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
