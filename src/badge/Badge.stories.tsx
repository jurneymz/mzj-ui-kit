import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Badge } from './Badge';

/** A short state label. The text says the state; the colour only helps to scan. */
const meta = {
  title: 'Parts/Feedback/Badge',
  component: Badge,
  args: { children: 'Draft' },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Tones: Story = {
  render: () => (
    <div className={st.buttons}>
      <Badge>
        <T>Draft</T>
      </Badge>
      <Badge tone="info">
        <T>In review</T>
      </Badge>
      <Badge tone="success">
        <T>Done</T>
      </Badge>
      <Badge tone="warning">
        <T>Due soon</T>
      </Badge>
      <Badge tone="error">
        <T>Failed</T>
      </Badge>
    </div>
  ),
};
