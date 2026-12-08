import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '@/storybook/T';
import { Fieldset } from '@/form/fieldset/Fieldset';
import { DateInput, type DateInputProps } from './DateInput';

interface ExampleProps extends DateInputProps {
  wrong?: boolean;
}

function Example({ wrong = false, ...props }: ExampleProps) {
  return (
    <Fieldset
      legend={<T>Date of birth</T>}
      description={<T>Example: 1990 4 15</T>}
      required
      error={wrong && <T>Enter a date that exists.</T>}
    >
      <DateInput birthday {...props} />
    </Fieldset>
  );
}

/**
 * The DADS date input: year, month and day in separate boxes. Use it when the person knows the date.
 * `toIsoDate(value)` gives "YYYY-MM-DD", or "" while the date is incomplete or not real.
 */
const meta = {
  title: 'Parts/Dates/DateInput',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

const april15 = { year: '1990', month: '4', day: '15' };

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: april15 } };
export const Disabled: Story = { args: { defaultValue: april15, disabled: true } };
export const WithError: Story = {
  args: { defaultValue: { year: '1990', month: '2', day: '31' }, wrong: true },
};
