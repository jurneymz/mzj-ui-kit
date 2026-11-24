import type { DateRange } from '../../calendar/dateRange';
import { RangeCalendar } from '../../calendar/RangeCalendar';
import { useMessages } from '../../locale/LocaleContext';
import { cx } from '../../theme/cx';
import { useControllableState } from '../../theme/useControllableState';
import { DateInput } from '../date-input/DateInput';
import { emptyDate, toDateParts, toIsoDate, type DateParts } from '../date-input/dateParts';
import { CalendarButton } from './CalendarButton';
import { CalendarPopover } from './CalendarPopover';
import * as s from './DatePicker.css';
import { usePopover } from './usePopover';

/** What is typed into the two date fields of a `DateRangePicker`. */
export interface DateRangeParts {
  start: DateParts;
  end: DateParts;
}

const emptyRangeParts: DateRangeParts = { start: emptyDate, end: emptyDate };

export interface DateRangePickerProps {
  /** The two dates, when the parent keeps them. */
  value?: DateRangeParts;
  defaultValue?: DateRangeParts;
  onChange?: (value: DateRangeParts) => void;
  /** With names, the two dates are sent with the form as "YYYY-MM-DD". */
  startName?: string;
  endName?: string;
  /** The first and the last day the calendar offers, as "YYYY-MM-DD". Empty: no limit. */
  min?: string;
  max?: string;
  /** Height of the boxes: lg 56px, md 48px, sm 40px. */
  size?: 'sm' | 'md' | 'lg';
  /** Error styling. Inside a `Fieldset` with an `error`, the fieldset decides. */
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * From one date to another: a stay, a trip, a period. Two date fields share one calendar, where
 * the first pick is the start and the second the end. The dates can also be typed.
 * Put it in a `Fieldset`, whose legend is the question: "Period of use".
 */
export function DateRangePicker({
  value,
  defaultValue = emptyRangeParts,
  onChange,
  startName,
  endName,
  min,
  max,
  size,
  invalid,
  disabled = false,
  className,
}: DateRangePickerProps) {
  const { calendar } = useMessages();
  const [dates, setDates] = useControllableState(value, defaultValue, onChange);
  const { buttonRef, open, toggle, close } = usePopover();

  const range: DateRange = { start: toIsoDate(dates.start), end: toIsoDate(dates.end) };

  const handleStart = (start: DateParts) => setDates({ ...dates, start });
  const handleEnd = (end: DateParts) => setDates({ ...dates, end });
  const handleRange = (picked: DateRange) => {
    setDates({ start: toDateParts(picked.start), end: toDateParts(picked.end) });
    // The second pick completes the range: that is the end of the task.
    if (picked.end) close();
  };

  return (
    <div className={cx(s.root, className)}>
      <div className={s.field}>
        <div role="group" aria-label={calendar.start} className={s.end}>
          <span className={s.endLabel} aria-hidden>
            {calendar.start}
          </span>
          <DateInput
            value={dates.start}
            onChange={handleStart}
            name={startName}
            size={size}
            invalid={invalid}
            disabled={disabled}
          />
        </div>
        <div role="group" aria-label={calendar.end} className={s.end}>
          <span className={s.endLabel} aria-hidden>
            {calendar.end}
          </span>
          <DateInput
            value={dates.end}
            onChange={handleEnd}
            name={endName}
            size={size}
            invalid={invalid}
            disabled={disabled}
          />
        </div>
        <CalendarButton ref={buttonRef} open={open} disabled={disabled} onClick={toggle} />
      </div>
      {open && (
        <CalendarPopover onClose={close}>
          <RangeCalendar value={range} onChange={handleRange} min={min} max={max} />
        </CalendarPopover>
      )}
    </div>
  );
}
