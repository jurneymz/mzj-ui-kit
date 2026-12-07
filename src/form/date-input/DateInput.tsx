import type { ChangeEvent, ClipboardEvent, CompositionEvent } from 'react';
import { useMessages } from '../../locale/LocaleContext';
import { cx } from '../../theme/cx';
import { useControllableState } from '../../hooks/useControllableState';
import { useChoiceGroup } from '../fieldset/ChoiceGroupContext';
import * as s from './DateInput.css';
import { DatePart } from './DatePart';
import { digitsOf, emptyDate, readDate, toIsoDate, type DateParts } from './dateParts';

export interface DateInputProps {
  /** What is in the three boxes, when the parent keeps it. */
  value?: DateParts;
  defaultValue?: DateParts;
  onChange?: (value: DateParts) => void;
  /** With a name, the date is sent with the form as "YYYY-MM-DD" (empty while it is not a real date). */
  name?: string;
  /** Height of the boxes: lg 56px, md 48px, sm 40px. */
  size?: 'sm' | 'md' | 'lg';
  /** Error styling. Inside a `Fieldset` with an `error`, the fieldset decides. */
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Set for a date of birth, so the browser can fill it in. */
  birthday?: boolean;
  'aria-describedby'?: string;
  className?: string;
}

/**
 * The DADS date input: separate boxes for year, month and day.
 * Typing a date is faster and less error-prone than a calendar when the date is known (a birthday,
 * a date on a document). Put it in a `Fieldset`, whose legend is the question: "Date of birth".
 */
export function DateInput({
  value,
  defaultValue = emptyDate,
  onChange,
  name,
  size = 'md',
  invalid,
  disabled = false,
  readOnly = false,
  birthday = false,
  className,
  'aria-describedby': describedBy,
}: DateInputProps) {
  const messages = useMessages();
  const group = useChoiceGroup({ invalid });
  const [date, setDate] = useControllableState(value, defaultValue, onChange);

  const setPart = (box: HTMLInputElement, typed: string) => {
    const part = box.dataset.part as keyof DateParts;
    setDate({ ...date, [part]: typed });
  };

  // The boxes hold digits only. Text that is still being composed (full-width digits from a
  // Japanese keyboard) is left as it is until it is confirmed: changing it would break it off.
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const box = event.currentTarget;
    const composing = (event.nativeEvent as InputEvent).isComposing === true;
    if (composing) {
      setPart(box, box.value);
      return;
    }
    setPart(box, digitsOf(box.value));
  };
  const handleCompositionEnd = (event: CompositionEvent<HTMLInputElement>) => {
    setPart(event.currentTarget, digitsOf(event.currentTarget.value));
  };

  // A whole date pasted into any of the boxes fills all three.
  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const whole = readDate(event.clipboardData.getData('text'));
    if (!whole) return;
    event.preventDefault();
    setDate(whole);
  };

  /** What the three boxes share. */
  const shared = {
    'aria-invalid': group.invalid || undefined,
    'aria-describedby': describedBy,
    disabled,
    readOnly,
    onChange: handleChange,
    onCompositionEnd: handleCompositionEnd,
    onPaste: handlePaste,
  };

  return (
    <div className={cx(s.root[size], className)}>
      <DatePart
        {...shared}
        label={messages.dateInput.year}
        wide
        data-part="year"
        value={date.year}
        maxLength={4}
        autoComplete={birthday ? 'bday-year' : 'off'}
      />
      <DatePart
        {...shared}
        label={messages.dateInput.month}
        data-part="month"
        value={date.month}
        maxLength={2}
        autoComplete={birthday ? 'bday-month' : 'off'}
      />
      <DatePart
        {...shared}
        label={messages.dateInput.day}
        data-part="day"
        value={date.day}
        maxLength={2}
        autoComplete={birthday ? 'bday-day' : 'off'}
      />
      {name && <input type="hidden" name={name} value={toIsoDate(date)} />}
    </div>
  );
}
