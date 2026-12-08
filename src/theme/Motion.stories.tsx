import type { Meta, StoryObj } from '@storybook/react-vite';
import { MotionSample } from '../storybook/theme/MotionSample';

/**
 * How things appear and go away. The movements are kept in one file (`src/theme/motion.css.ts`)
 * and given to the parts from there; an app gives one to anything with a class:
 * `<Card className={enter.rise} />`. They all take `--mzj-motion-duration` (0.1 second), and do
 * not play for people who ask for reduced motion.
 */
const meta = {
  title: 'Theme/Motion',
  component: MotionSample,
} satisfies Meta<typeof MotionSample>;
export default meta;

export const Enter: StoryObj<typeof meta> = {};
