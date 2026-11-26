import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { Spinner } from './Spinner';

/** Shows that something is loading. Screen readers hear the label ("Loading" unless you set one). */
const meta = {
  title: 'Parts/Feedback/Spinner',
  component: Spinner,
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className={st.buttons}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};
