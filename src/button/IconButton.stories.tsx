import type { Meta, StoryObj } from '@storybook/react-vite';
import { AddIcon, CloseIcon, SearchIcon } from '../icons';
import { iconArg } from '../storybook/iconControl';
import { IconButton } from './IconButton';

const icon = iconArg(
  'icon',
  { Close: <CloseIcon />, Add: <AddIcon />, Search: <SearchIcon /> },
  { allowNone: false },
);

const meta = {
  title: 'Parts/Actions/IconButton',
  component: IconButton,
  argTypes: {
    ...icon.argTypes,
    variant: { control: 'inline-radio', options: ['solid', 'ghost'] },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
  decorators: [icon.decorator],
  args: { 'aria-label': 'Close', icon: 'Close' },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** For a button beside text, such as removing a row of a list. */
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Add: Story = { args: { 'aria-label': 'Add item', icon: 'Add' } };
