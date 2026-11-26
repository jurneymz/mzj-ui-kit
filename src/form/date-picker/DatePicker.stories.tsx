import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../../storybook/T';
import * as st from '../../storybook/story.css';
import { Fieldset } from '../fieldset/Fieldset';
import { DatePicker, type DatePickerProps } from './DatePicker';

interface ExampleProps extends DatePickerProps {
  wrong?: boolean;
}

function Example({ wrong = false, ...props }: ExampleProps) {
  return (
    <div className={st.stageCalendar}>
      <Fieldset
        legend={<T>Preferred date</T>}
        description={<T>Type it or choose from the calendar.</T>}
        error={wrong && <T>Enter a date that exists.</T>}
      >
        <DatePicker name="date" {...props} />
      </Fieldset>
    </div>
  );
}

/** The DADS date picker: three boxes to type into, and a button that opens a calendar. */
const meta = {
  title: 'Parts/Dates/DatePicker',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: { year: '2025', month: '2', day: '18' } } };
export const WithError: Story = {
  args: { defaultValue: { year: '2025', month: '2', day: '31' }, wrong: true },
};
