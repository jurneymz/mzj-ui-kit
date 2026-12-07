import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { useMessages } from '../../locale/LocaleContext';
import { usePressOutside } from '../../hooks/usePressOutside';
import * as s from './DatePicker.css';

export interface CalendarPopoverProps {
  /** Called for Esc and for a press anywhere outside the picker. */
  onClose: () => void;
  children: ReactNode;
}

/**
 * The panel that holds the calendar of a date picker, under the field.
 * When it opens, focus moves to the day the calendar starts on.
 */
export function CalendarPopover({ onClose, children }: CalendarPopoverProps) {
  const { calendar } = useMessages();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]')?.focus();
  }, []);

  // A press outside the whole picker (field, button and panel) closes it.
  const picker = () => panel.current?.parentElement;
  usePressOutside(picker, onClose);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape') return;
    // A dialog around the picker stays open. The browser closes a <dialog> on Esc by itself,
    // unless the key press is taken here (`preventDefault`); `stopPropagation` is for a parent
    // that listens with React.
    event.preventDefault();
    event.stopPropagation();
    onClose();
  };

  return (
    // Esc is the one key handled here; everything inside has its own keys.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      ref={panel}
      role="dialog"
      aria-label={calendar.dialog}
      className={s.popover}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}
