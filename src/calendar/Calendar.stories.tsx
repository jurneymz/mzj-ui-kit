import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar } from './Calendar';

/**
 * The DADS calendar. Choose a day with the pointer, or with the keyboard: arrows move by a day or a
 * week, Page Up and Page Down by a month, Enter or Space chooses.
 */
const meta = {
  title: 'Parts/Dates/Calendar',
  component: Calendar,
  args: { defaultValue: '2025-02-18' },
} satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Chosen: Story = {};
export const WithLimits: Story = { args: { min: '2025-02-10', max: '2025-03-10' } };
