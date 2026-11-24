import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { addDays, addMonths, clampDay, todayIso, weekdayOf } from './dates';

/**
 * Which month a calendar shows and which day holds the keyboard focus.
 * The month is always the month of the focused day, so there is one piece of state, not two.
 *
 * Keys, on a day: arrows move by a day or a week, Home and End go to the ends of the week,
 * Page Up and Page Down change the month (with Shift: the year).
 */
export function useCalendarView(startAt: string, min: string, max: string) {
  const gridRef = useRef<HTMLTableElement>(null);
  const [focused, setFocused] = useState(() => clampDay(startAt || todayIso(), min, max));
  // Set when the keyboard moved the day: the button of the new day then takes the focus.
  const followFocus = useRef(false);

  useEffect(() => {
    if (!followFocus.current) return;
    followFocus.current = false;
    gridRef.current?.querySelector<HTMLElement>(`[data-day="${focused}"]`)?.focus();
  }, [focused]);

  /** Show the month of `day` and make it the day Tab lands on. */
  const goTo = (day: string) => setFocused(clampDay(day, min, max));

  const moveTo = (day: string) => {
    followFocus.current = true;
    goTo(day);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const monthStep = event.shiftKey ? 12 : 1;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -weekdayOf(focused)),
      End: () => addDays(focused, 6 - weekdayOf(focused)),
      PageUp: () => addMonths(focused, -monthStep),
      PageDown: () => addMonths(focused, monthStep),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    moveTo(move());
  };

  return { gridRef, focused, goTo, handleKeyDown };
}
