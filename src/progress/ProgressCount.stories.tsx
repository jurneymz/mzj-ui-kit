import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { ProgressCount } from './ProgressCount';

/**
 * How far a piece of work has come, as a count and a bar. For work the person does one thing
 * at a time (findings dealt with, steps done). The bar is the flat one of `UsageMeter`.
 */
const meta = {
  title: 'Parts/Feedback/ProgressCount',
  component: ProgressCount,
  args: { label: 'Handled', value: 2, max: 6 },
  decorators: [
    (Story) => (
      <div className={st.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressCount>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Started: Story = {};
export const NotStarted: Story = { args: { value: 0 } };
export const Done: Story = { args: { value: 6 } };
