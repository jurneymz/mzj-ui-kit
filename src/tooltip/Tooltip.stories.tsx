import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../badge/Badge';
import * as st from '../storybook/story.css';
import { Tooltip } from './Tooltip';

/**
 * Something small with more to say: hover it, focus it with Tab, or tap it. Esc closes it.
 * For a word in a sentence use `Term`, which is made of this.
 */
const meta = {
  title: 'Parts/Feedback/Tooltip',
  component: Tooltip,
  args: {
    children: <Badge>+3</Badge>,
    description: 'Small businesses, Guide, Fees',
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <p className={st.roomAbove}>
        <Story />
      </p>
    ),
  ],
} satisfies Meta<typeof Tooltip>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
