import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { TextDiff } from './TextDiff';

/**
 * A correction shown in place. Give the text as it was and as it is suggested; the difference is
 * worked out by words (with the browser's word boundaries, which also work for Japanese).
 */
const meta = {
  title: 'Parts/Chat and AI/TextDiff',
  component: TextDiff,
  args: {
    before: 'Please submit the form until Friday.',
    after: 'Please submit the form by Friday, 14 March.',
  },
  decorators: [
    (Story) => (
      <div className={st.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextDiff>;
export default meta;
export const Correction: StoryObj<typeof meta> = {};
