import type { Meta, StoryObj } from '@storybook/react-vite';
import { Disclosure } from './Disclosure';

/**
 * The DADS disclosure: a line that opens to show more. For what most people can skip.
 * It is the browser's own <details>, so the keyboard and "find in page" work as usual.
 */
const meta = {
  title: 'Parts/Data/Disclosure',
  component: Disclosure,
  args: {
    summary: 'How the fee is calculated',
    children: 'The fee for a standard application is 300 yen.',
  },
} satisfies Meta<typeof Disclosure>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { open: true } };
