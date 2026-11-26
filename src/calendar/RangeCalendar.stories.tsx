import type { Meta, StoryObj } from '@storybook/react-vite';
import { RangeCalendar } from './RangeCalendar';

/**
 * A calendar for two days. The first pick is the start, the second the end; the days between are
 * shaded. A pick before the start moves the start.
 */
const meta = {
  title: 'Parts/Dates/RangeCalendar',
  component: RangeCalendar,
} satisfies Meta<typeof RangeCalendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
  args: { defaultValue: { start: '2025-02-12', end: '2025-02-18' } },
};
export const StartOnly: Story = { args: { defaultValue: { start: '2025-02-12', end: '' } } };
