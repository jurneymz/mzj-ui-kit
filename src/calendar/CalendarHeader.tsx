import type { ChangeEvent } from 'react';
import { Select } from '../form/select/Select';
import { ArrowLeftIcon, ArrowRightIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import * as s from './Calendar.css';
import { addMonths, monthName, todayIso, withYear, yearName, yearOf } from './dates';

export interface CalendarHeaderProps {
  /** The day whose month is shown. */
  focused: string;
  min: string;
  max: string;
  onGoTo: (day: string) => void;
}

/** Without limits, the years offered run from a century back to ten years ahead. */
const YEARS_BACK = 100;
const YEARS_AHEAD = 10;

/** The top of a calendar: a year select, then the month between a "previous" and a "next" button. */
export function CalendarHeader({ focused, min, max, onGoTo }: CalendarHeaderProps) {
  const messages = useMessages();
  const { calendar, lang } = messages;

  const thisYear = yearOf(todayIso());
  // The years to choose from: between `min` and `max` when they are given, otherwise some years
  // round this one, and always the year that shows.
  let firstYear = Math.min(thisYear - YEARS_BACK, yearOf(focused));
  let lastYear = Math.max(thisYear + YEARS_AHEAD, yearOf(focused));
  if (min) firstYear = yearOf(min);
  if (max) lastYear = yearOf(max);
  const years = [];
  for (let year = firstYear; year <= lastYear; year += 1) years.push(year);

  const handleYear = (event: ChangeEvent<HTMLSelectElement>) => {
    onGoTo(withYear(focused, Number(event.currentTarget.value)));
  };
  const handlePrevious = () => onGoTo(addMonths(focused, -1));
  const handleNext = () => onGoTo(addMonths(focused, 1));

  return (
    <div className={s.header}>
      <Select size="sm" aria-label={calendar.year} value={yearOf(focused)} onChange={handleYear}>
        {years.map((year) => (
          <option key={year} value={year}>
            {yearName(year, lang)}
          </option>
        ))}
      </Select>
      <div className={s.months}>
        <button
          type="button"
          className={s.monthButton}
          aria-label={calendar.previousMonth}
          onClick={handlePrevious}
        >
          <ArrowLeftIcon size={16} />
        </button>
        {/* Read out when the month changes, since the buttons themselves do not say which month came. */}
        <p className={s.month} aria-live="polite">
          {monthName(focused, lang)}
        </p>
        <button
          type="button"
          className={s.monthButton}
          aria-label={calendar.nextMonth}
          onClick={handleNext}
        >
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
