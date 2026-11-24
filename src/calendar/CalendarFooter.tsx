import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import * as s from './Calendar.css';

export interface CalendarFooterProps {
  onClear: () => void;
  onToday: () => void;
}

/** The bottom of a calendar: "Clear" at the left, "Today" at the right. */
export function CalendarFooter({ onClear, onToday }: CalendarFooterProps) {
  const { calendar } = useMessages();
  return (
    <div className={s.footer}>
      <Button variant="text" size="sm" onClick={onClear}>
        {calendar.clear}
      </Button>
      <Button variant="outline" size="sm" onClick={onToday}>
        {calendar.today}
      </Button>
    </div>
  );
}
