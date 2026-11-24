import type { ComponentPropsWithoutRef } from 'react';
import * as s from './DateInput.css';

export interface DatePartProps extends ComponentPropsWithoutRef<'input'> {
  /** "Year", "Month" or "Day": the small label on the top edge of the box. */
  label: string;
  /** The year box is wider: it holds four digits. */
  wide?: boolean;
}

/** One box of a `DateInput`: digits only, with the number pad on phones. */
export function DatePart({ label, wide = false, ...rest }: DatePartProps) {
  return (
    <label className={s.part}>
      <span className={s.partLabel}>{label}</span>
      <input
        type="text"
        inputMode="numeric"
        pattern="\d*"
        className={wide ? s.box.wide : s.box.narrow}
        {...rest}
      />
    </label>
  );
}
