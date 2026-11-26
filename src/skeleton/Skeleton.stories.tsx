import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { Skeleton } from './Skeleton';

/** Grey lines where text is about to appear. Use it when you know roughly what is coming. */
const meta = {
  title: 'Parts/Feedback/Skeleton',
  component: Skeleton,
  decorators: [
    (Story) => (
      <div className={st.medium}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeLines: Story = {};
export const OneLine: Story = { args: { lines: 1 } };
