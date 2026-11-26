import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../../storybook/T';
import * as st from '../../storybook/story.css';
import { Fieldset } from '../fieldset/Fieldset';
import { DateRangePicker, type DateRangePickerProps } from './DateRangePicker';

interface ExampleProps extends DateRangePickerProps {
  wrong?: boolean;
}

function Example({ wrong = false, ...props }: ExampleProps) {
  return (
    <div className={st.stageCalendar}>
      <Fieldset
        legend={<T>Period of stay</T>}
        description={<T>Type it or choose from the calendar.</T>}
        error={wrong && <T>Enter an end date on or after the start date.</T>}
      >
        <DateRangePicker startName="from" endName="to" {...props} />
      </Fieldset>
    </div>
  );
}

/**
 * From one date to another, as when booking a stay or a flight. Open the calendar and pick the
 * first day, then the last. The dates can also be typed.
 */
const meta = {
  title: 'Parts/Dates/DateRangePicker',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = {
  args: {
    defaultValue: {
      start: { year: '2025', month: '2', day: '12' },
      end: { year: '2025', month: '2', day: '18' },
    },
  },
};
export const WithError: Story = {
  args: {
    defaultValue: {
      start: { year: '2025', month: '2', day: '18' },
      end: { year: '2025', month: '2', day: '12' },
    },
    wrong: true,
  },
};
