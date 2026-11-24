import { Calendar } from '../../calendar/Calendar';
import { cx } from '../../theme/cx';
import { useControllableState } from '../../theme/useControllableState';
import { DateInput, type DateInputProps } from '../date-input/DateInput';
import { emptyDate, toDateParts, toIsoDate } from '../date-input/dateParts';
import { CalendarButton } from './CalendarButton';
import { CalendarPopover } from './CalendarPopover';
import * as s from './DatePicker.css';
import { usePopover } from './usePopover';

export interface DatePickerProps extends DateInputProps {
  /** The first and the last day the calendar offers, as "YYYY-MM-DD". Empty: no limit. */
  min?: string;
  max?: string;
}

/**
 * The DADS date picker: the three boxes of `DateInput`, plus a button that opens a calendar.
 * Typing and the calendar fill the same value, so either way works.
 * Put it in a `Fieldset`, whose legend is the question.
 */
export function DatePicker({
  value,
  defaultValue = emptyDate,
  onChange,
  min,
  max,
  className,
  ...input
}: DatePickerProps) {
  const [date, setDate] = useControllableState(value, defaultValue, onChange);
  const { buttonRef, open, toggle, close } = usePopover();

  const handlePick = (day: string) => {
    setDate(toDateParts(day));
    // Choosing a day is the end of the task; "Clear" leaves the calendar open to choose again.
    if (day) close();
  };

  return (
    <div className={cx(s.root, className)}>
      <div className={s.field}>
        <DateInput {...input} value={date} onChange={setDate} />
        <CalendarButton
          ref={buttonRef}
          open={open}
          disabled={input.disabled || input.readOnly}
          onClick={toggle}
        />
      </div>
      {open && (
        <CalendarPopover onClose={close}>
          <Calendar value={toIsoDate(date)} onChange={handlePick} min={min} max={max} />
        </CalendarPopover>
      )}
    </div>
  );
}
