import type { Meta, StoryObj } from '@storybook/react-vite';
import { FaqAccordion } from '../storybook/data/FaqAccordion';

/**
 * The DADS accordion. Each heading opens what is under it; several can be open at once. With the
 * same `name` on the items, opening one closes the others.
 */
const meta = {
  title: 'Parts/Data/Accordion',
  component: FaqAccordion,
} satisfies Meta<typeof FaqAccordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OneAtATime: Story = { args: { oneAtATime: true } };
