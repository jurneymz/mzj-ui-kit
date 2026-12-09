import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '@/storybook/story.css';
import { Score } from './Score';
import { Stack } from '@/stack/Stack';

/** How well a document matched a search, as a percentage with a short bar. `value` is 0 to 1. */
const meta = {
  title: 'Parts/Chat and AI/Score',
  component: Score,
  args: { value: 0.92 },
} satisfies Meta<typeof Score>;
export default meta;
type Story = StoryObj<typeof meta>;

export const High: Story = {};
export const Scale: Story = {
  render: () => (
    <Stack gap={16} className={st.narrow}>
      <Score value={0.92} />
      <Score value={0.71} />
      <Score value={0.38} />
    </Stack>
  ),
};
