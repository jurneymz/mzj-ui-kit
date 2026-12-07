import { cx } from '../theme/cx';
import { useControllableState } from '../hooks/useControllableState';
import * as s from './Calendar.css';
import type { DayMark } from './CalendarDay';
import { CalendarFooter } from './CalendarFooter';
import { CalendarGrid } from './CalendarGrid';
import { CalendarHeader } from './CalendarHeader';
import { clampDay, todayIso } from './dates';
import { useCalendarView } from './useCalendarView';

export interface CalendarProps {
  /** The chosen day as "YYYY-MM-DD", when the parent keeps it. "" means none. */
  value?: string;
  defaultValue?: string;
  /** Called with the day that was picked, or "" when it was cleared. */
  onChange?: (day: string) => void;
  /** The first and the last day that can be chosen, as "YYYY-MM-DD". Empty: no limit. */
  min?: string;
  max?: string;
  className?: string;
}

/**
 * The DADS calendar for one day: a year list, the month between two buttons, and the days.
 * Keys, on a day: arrows move by a day or a week, Home and End go to the ends of the week,
 * Page Up and Page Down change the month, Enter or Space chooses.
 * For two days, use `RangeCalendar`.
 */
export function Calendar({
  value,
  defaultValue = '',
  onChange,
  min = '',
  max = '',
  className,
}: CalendarProps) {
  const [chosen, setChosen] = useControllableState(value, defaultValue, onChange);
  const view = useCalendarView(chosen, min, max);

  const markOf = (day: string): DayMark => {
    if (day === chosen) return 'selected';
    return undefined;
  };

  const handleClear = () => setChosen('');
  const handleToday = () => {
    const today = clampDay(todayIso(), min, max);
    view.goTo(today);
    setChosen(today);
  };

  return (
    <div className={cx(s.root, className)}>
      <CalendarHeader focused={view.focused} min={min} max={max} onGoTo={view.goTo} />
      <CalendarGrid
        gridRef={view.gridRef}
        focused={view.focused}
        onKeyDown={view.handleKeyDown}
        min={min}
        max={max}
        markOf={markOf}
        onPick={setChosen}
      />
      <CalendarFooter onClear={handleClear} onToday={handleToday} />
    </div>
  );
}
