import { useMessages } from '../locale/LocaleContext';
import * as s from './Calendar.css';
import { dayOf, fullDate } from './dates';

/**
 * How a day takes part in the selection. `selected`: the one chosen day, or a start with no end yet.
 * `start` and `end`: the two ends of a range. `between`: inside it. `undefined`: not part of it.
 */
export type DayMark = 'selected' | 'start' | 'end' | 'between' | undefined;

export interface CalendarDayProps {
  /** "YYYY-MM-DD" */
  day: string;
  mark: DayMark;
  /** The one day of the month that Tab lands on. */
  focusable: boolean;
  today: boolean;
  disabled: boolean;
  onPick: (day: string) => void;
  /** The pointer is over this day. A range calendar uses it to preview the end. */
  onPoint?: (day: string) => void;
}

/**
 * One day of the grid. Screen readers hear the whole date, not only the number, and "pressed" for a
 * chosen day.
 */
export function CalendarDay({
  day,
  mark,
  focusable,
  today,
  disabled,
  onPick,
  onPoint,
}: CalendarDayProps) {
  const { calendar, lang } = useMessages();
  const chosen = mark === 'selected' || mark === 'start' || mark === 'end';

  let label = fullDate(day, lang);
  if (today) label = calendar.isToday(label);

  const handleClick = () => onPick(day);
  const handlePoint = () => onPoint?.(day);

  return (
    <button
      type="button"
      className={chosen ? s.day.chosen : s.day.plain}
      aria-label={label}
      aria-pressed={chosen}
      aria-current={today ? 'date' : undefined}
      data-day={day}
      tabIndex={focusable ? 0 : -1}
      disabled={disabled}
      onClick={handleClick}
      onPointerEnter={handlePoint}
    >
      {dayOf(day)}
    </button>
  );
}
