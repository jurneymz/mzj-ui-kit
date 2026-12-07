import type { KeyboardEvent, Ref } from 'react';
import { useMessages } from '../locale/LocaleContext';
import * as s from './Calendar.css';
import { CalendarCell } from './CalendarCell';
import { CalendarDay, type DayMark } from './CalendarDay';
import { isOutside, monthAndYear, monthWeeks, todayIso, weekdayNames } from './dates';

export interface CalendarGridProps {
  /** From `useCalendarView`: the table, the day that holds the focus, and the arrow keys. */
  gridRef: Ref<HTMLTableElement>;
  focused: string;
  onKeyDown: (event: KeyboardEvent<HTMLTableElement>) => void;
  min: string;
  max: string;
  /** How each day takes part in the selection. */
  markOf: (day: string) => DayMark;
  onPick: (day: string) => void;
  onPoint?: (day: string) => void;
}

/** The days of one month as a table, a row per week, Sunday first. */
export function CalendarGrid({
  gridRef,
  focused,
  onKeyDown,
  min,
  max,
  markOf,
  onPick,
  onPoint,
}: CalendarGridProps) {
  const { lang } = useMessages();
  const today = todayIso();
  // A cell with no day in it (before the first, after the last of the month) has no mark.
  const markOfCell = (day: string | null) => {
    if (!day) return undefined;
    return markOf(day);
  };

  return (
    // The arrow keys of the days are handled once, here.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <table
      ref={gridRef}
      className={s.grid}
      aria-label={monthAndYear(focused, lang)}
      onKeyDown={onKeyDown}
    >
      <thead>
        <tr>
          {weekdayNames(lang).map((name) => (
            <th key={name} scope="col" className={s.weekday}>
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {monthWeeks(focused).map((week, row) => (
          // A month has a fixed number of weeks, so the position is a safe key.
          <tr key={row}>
            {week.map((day, column) => (
              <CalendarCell key={column} mark={markOfCell(day)}>
                {day && (
                  <CalendarDay
                    day={day}
                    mark={markOf(day)}
                    focusable={day === focused}
                    today={day === today}
                    disabled={isOutside(day, min, max)}
                    onPick={onPick}
                    onPoint={onPoint}
                  />
                )}
              </CalendarCell>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
