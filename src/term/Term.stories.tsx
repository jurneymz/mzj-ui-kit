import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { Term } from './Term';

/**
 * A word in running text with its meaning in a tooltip: hover it, focus it with Tab, or tap it.
 * Esc closes it. Use it for a term the reader may not know, not for something they must read.
 */
const meta = {
  title: 'Parts/Feedback/Term',
  component: Term,
  args: {
    children: 'business days',
    description: 'Monday to Friday, without public holidays.',
  },
  decorators: [
    (Story) => (
      <p className={st.roomAbove}>
        <Story />
      </p>
    ),
  ],
} satisfies Meta<typeof Term>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
