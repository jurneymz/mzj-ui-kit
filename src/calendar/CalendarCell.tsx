import type { ReactNode } from 'react';
import type { DayMark } from './CalendarDay';
import * as s from './Calendar.css';

export interface CalendarCellProps {
  /** How the day is marked (chosen, the start or the end of a range, between them). */
  mark?: DayMark;
  /** The day. Left out: an empty cell before the first or after the last day of the month. */
  children?: ReactNode;
}

/** One cell of the month. The mark of a range is drawn on the cell, so it runs from day to day. */
export function CalendarCell({ mark, children }: CalendarCellProps) {
  return (
    <td className={s.cell[mark ?? 'none']} data-mark={mark}>
      {children}
    </td>
  );
}
