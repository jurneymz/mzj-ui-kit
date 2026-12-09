import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm } from 'react-hook-form';
import { Button } from '@/button/Button';
import { toIsoDate } from '@/form/date-input/dateParts';
import type { DateRangeParts } from '@/form/date-picker/DateRangePicker';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { Form } from './Form';
import { RhfCombobox } from './RhfCombobox';
import { RhfDateRangePicker } from './RhfDateRangePicker';
import { RhfErrorSummary } from './RhfErrorSummary';
import { RhfFieldset } from './RhfFieldset';
import { RhfSwitch } from './RhfSwitch';
import { Stack } from '@/stack/Stack';

interface Values {
  prefecture: string;
  period: DateRangeParts;
  notify: boolean;
}

const noDate = { year: '', month: '', day: '' };
const prefectures = [
  'Hokkaido',
  'Tokyo',
  'Kanagawa',
  'Osaka',
  'Kyoto',
  'Fukuoka',
  'Okinawa',
] as const;

/**
 * The parts that keep a value React Hook Form cannot read from one input: a combobox, a date range
 * and a switch. Rules are written with `rules` here; a resolver (zod) works the same way.
 */
function BookingForm() {
  const t = useStoryText();
  const [sent, setSent] = useState<Values | null>(null);
  const form = useForm<Values>({
    defaultValues: { prefecture: '', period: { start: noDate, end: noDate }, notify: true },
  });

  const options = prefectures.map((name) => ({ value: name.toLowerCase(), label: t(name) }));

  /** Both dates must be real, and the end must not be before the start. */
  const checkPeriod = (value: unknown) => {
    const period = value as DateRangeParts; // the value of the "period" field
    const start = toIsoDate(period.start);
    const end = toIsoDate(period.end);
    if (!start) return t('Enter both dates.');
    if (!end) return t('Enter both dates.');
    if (end < start) return t('Enter an end date on or after the start date.');
    return true;
  };

  return (
    <Form form={form} onSubmit={setSent} className={st.narrow}>
      <Stack gap={24}>
        <RhfErrorSummary<Values> names={['prefecture', 'period']} />
        <RhfCombobox<Values>
          name="prefecture"
          label={<T>Prefecture</T>}
          description={<T>Type to narrow the list down.</T>}
          required
          options={options}
          rules={{ required: t('Choose a prefecture.') }}
        />
        <RhfFieldset<Values> name="period" legend={<T>Period of stay</T>} required>
          <RhfDateRangePicker<Values> name="period" rules={{ validate: checkPeriod }} />
        </RhfFieldset>
        <RhfSwitch<Values> name="notify">
          <T>Email notifications</T>
        </RhfSwitch>
        <div>
          <Button type="submit">
            <T>Send</T>
          </Button>
        </div>
        {sent && (
          <pre data-testid="values" className={st.values}>
            {JSON.stringify(sent, null, 2)}
          </pre>
        )}
      </Stack>
    </Form>
  );
}

const meta = {
  title: 'Examples/Forms/Booking form (React Hook Form)',
  component: BookingForm,
} satisfies Meta<typeof BookingForm>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
