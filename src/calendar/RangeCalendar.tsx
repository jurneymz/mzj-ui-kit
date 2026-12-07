import { useState } from 'react';
import { cx } from '../theme/cx';
import { useControllableState } from '../theme/useControllableState';
import * as s from './Calendar.css';
import type { DayMark } from './CalendarDay';
import { CalendarFooter } from './CalendarFooter';
import { CalendarGrid } from './CalendarGrid';
import { CalendarHeader } from './CalendarHeader';
import { emptyRange, pickDay, type DateRange } from './dateRange';
import { clampDay, todayIso } from './dates';
import { useCalendarView } from './useCalendarView';

export interface RangeCalendarProps {
  /** The two days, when the parent keeps them. */
  value?: DateRange;
  defaultValue?: DateRange;
  /** Called on every pick. The range is complete when `end` is not "". */
  onChange?: (range: DateRange) => void;
  /** The first and the last day that can be chosen, as "YYYY-MM-DD". Empty: no limit. */
  min?: string;
  max?: string;
  className?: string;
}

/**
 * A calendar for two days: the first pick is the start, the second the end, and the days between
 * are shaded. While only the start is set, the day under the pointer previews the end.
 * The frame, the day buttons and the keys are those of `Calendar`.
 */
export function RangeCalendar({
  value,
  defaultValue = emptyRange,
  onChange,
  min = '',
  max = '',
  className,
}: RangeCalendarProps) {
  const [range, setRange] = useControllableState(value, defaultValue, onChange);
  const view = useCalendarView(range.start, min, max);
  const [pointed, setPointed] = useState('');

  // The end to draw: the real one, or the day under the pointer while the end is still open.
  let end = range.end;
  if (!end) {
    if (pointed > range.start) end = pointed;
  }

  const markOf = (day: string): DayMark => {
    if (!range.start) return undefined;
    // The first day alone is simply chosen; with an end it is where the range starts.
    if (day === range.start) {
      if (end) return 'start';
      return 'selected';
    }
    if (day === end) return 'end';
    if (day > range.start) {
      if (day < end) return 'between';
    }
    return undefined;
  };

  const handlePick = (day: string) => setRange(pickDay(range, day));
  const handleClear = () => setRange(emptyRange);
  const handleToday = () => view.goTo(clampDay(todayIso(), min, max));
  const handleLeave = () => setPointed('');

  return (
    <div className={cx(s.root, className)} onPointerLeave={handleLeave}>
      <CalendarHeader focused={view.focused} min={min} max={max} onGoTo={view.goTo} />
      <CalendarGrid
        gridRef={view.gridRef}
        focused={view.focused}
        onKeyDown={view.handleKeyDown}
        min={min}
        max={max}
        markOf={markOf}
        onPick={handlePick}
        onPoint={setPointed}
      />
      <CalendarFooter onClear={handleClear} onToday={handleToday} />
    </div>
  );
}
