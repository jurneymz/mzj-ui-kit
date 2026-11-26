import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { T } from '../storybook/T';
import { EmptyState } from './EmptyState';

/** What a list or a conversation shows while it is empty: why, and what to do next. */
const meta = {
  title: 'Parts/Feedback/EmptyState',
  component: EmptyState,
  args: {
    title: 'No applications yet',
    children: 'Applications you receive are listed here.',
  },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextOnly: Story = {};
export const WithAction: Story = {
  args: {
    actions: (
      <Button variant="outline" size="sm">
        <T>Create an application</T>
      </Button>
    ),
  },
};
