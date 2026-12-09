import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { ToolCall } from './ToolCall';
import { Stack } from '@/stack/Stack';

/**
 * One step an assistant took with a tool, shown inside its answer. Name it in the words of the person
 * reading ("Searching the application guide"), not after the function. With children it opens to show
 * what went in and what came out.
 */
const meta = {
  title: 'Parts/Chat and AI/ToolCall',
  component: ToolCall,
  args: { name: 'Searching the application guide', status: 'running' },
} satisfies Meta<typeof ToolCall>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Running: Story = {};
export const Done: Story = { args: { status: 'done' } };

export const States: Story = {
  render: () => (
    <Stack gap={16} className={st.narrow}>
      <ToolCall name={<T>Searching the application guide</T>} status="done" defaultOpen>
        <T>Query: how to apply. 3 pages found.</T>
      </ToolCall>
      <ToolCall name={<T>Checking your application status</T>} status="running" />
      <ToolCall name={<T>Calculating the fee</T>} status="failed">
        <T>The service did not answer. Try again later.</T>
      </ToolCall>
    </Stack>
  ),
};
