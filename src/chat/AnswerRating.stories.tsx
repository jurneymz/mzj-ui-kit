import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnswerRating } from './AnswerRating';

/**
 * Asks whether an answer helped, with words on the buttons. Press "Not helpful" to see the box that
 * asks why. Once rated, it thanks the person.
 */
const meta = {
  title: 'Parts/Chat and AI/AnswerRating',
  component: AnswerRating,
  args: { onRate: () => undefined },
} satisfies Meta<typeof AnswerRating>;
export default meta;
export const Asking: StoryObj<typeof meta> = {};
