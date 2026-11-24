import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { ArrowDownIcon, CalendarMonthIcon } from '../../icons';
import { useMessages } from '../../locale/LocaleContext';
import * as s from './DatePicker.css';

export interface CalendarButtonProps extends ComponentPropsWithoutRef<'button'> {
  /** The calendar is showing. */
  open: boolean;
}

/** The DADS calendar button beside a date field: a calendar icon and an arrow that turns when open. */
export const CalendarButton = forwardRef<HTMLButtonElement, CalendarButtonProps>(
  function CalendarButton({ open, ...rest }, ref) {
    const { calendar } = useMessages();
    return (
      <button
        ref={ref}
        type="button"
        className={s.button}
        aria-label={calendar.open}
        aria-expanded={open}
        {...rest}
      >
        <CalendarMonthIcon />
        <ArrowDownIcon size={16} className={open ? s.arrow.up : s.arrow.down} />
      </button>
    );
  },
);
