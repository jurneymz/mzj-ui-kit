import type { Meta, StoryObj } from '@storybook/react-vite';
import { iconArg } from '../storybook/iconControl';
import { IconButton } from './IconButton';

const Cross = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
);

const Plus = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M8 2v12M2 8h12" /></svg>
);

const icon = iconArg('icon', { Cross: <Cross />, Plus: <Plus /> }, { allowNone: false });

const meta = {
  title: 'Parts/IconButton',
  component: IconButton,
  argTypes: {
    ...icon.argTypes,
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
  decorators: [icon.decorator],
  args: { 'aria-label': 'Close', icon: 'Cross' },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Add: Story = { args: { 'aria-label': 'Add item', icon: 'Plus' } };
