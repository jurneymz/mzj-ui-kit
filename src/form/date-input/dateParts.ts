/** What is typed into the three boxes of a `DateInput`, as text. */
export interface DateParts {
  year: string;
  month: string;
  day: string;
}

export const emptyDate: DateParts = { year: '', month: '', day: '' };

const NOT_A_DIGIT = /\D/g;

/**
 * The digits of what was typed, as the usual ones. A Japanese keyboard left in its full-width
 * mode gives "２０２５": that is 2025. Anything that is not a digit is dropped.
 */
export function digitsOf(typed: string): string {
  return typed.normalize('NFKC').replace(NOT_A_DIGIT, '');
}

/** A date with something between its parts: 2025/4/15, 2025-04-15, 2025年4月15日. */
const WRITTEN_OUT = /^\D*(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*$/;
/** A date as eight digits in a row: 20250415. */
const IN_A_ROW = /^(\d{4})(\d{2})(\d{2})$/;

/**
 * A whole date that was pasted, as the three boxes show it, or undefined when the text is not
 * one. Year first, as dates are written in Japan and in ISO.
 */
export function readDate(pasted: string): DateParts | undefined {
  const text = pasted.normalize('NFKC').trim();
  const found = WRITTEN_OUT.exec(text) ?? IN_A_ROW.exec(text);
  if (!found) return undefined;
  const [, year, month, day] = found;
  return { year: String(Number(year)), month: String(Number(month)), day: String(Number(day)) };
}

/**
 * The date as "YYYY-MM-DD", or "" while it is incomplete or not a real date (31 February).
 * Use it to validate and to send the value.
 */
export function toIsoDate({ year, month, day }: DateParts): string {
  const yearNumber = Number(digitsOf(year));
  const monthNumber = Number(digitsOf(month));
  const dayNumber = Number(digitsOf(day));
  const isComplete = [year, month, day].every((part) => part !== '');
  if (!isComplete) return '';
  if (![yearNumber, monthNumber, dayNumber].every(Number.isInteger)) return '';

  // A real date survives the round trip: 31 February comes back as March, so it does not match.
  const date = new Date(Date.UTC(yearNumber, monthNumber - 1, dayNumber));
  date.setUTCFullYear(yearNumber); // years 0 to 99 would otherwise be read as 1900 to 1999
  const real =
    date.getUTCFullYear() === yearNumber &&
    date.getUTCMonth() === monthNumber - 1 &&
    date.getUTCDate() === dayNumber;
  if (!real) return '';

  const pad = (value: number, length: number) => String(value).padStart(length, '0');
  return `${pad(yearNumber, 4)}-${pad(monthNumber, 2)}-${pad(dayNumber, 2)}`;
}

/** "1990-04-15" as what the three boxes show: 1990, 4, 15. "" gives three empty boxes. */
export function toDateParts(iso: string): DateParts {
  if (!iso) return emptyDate;
  const [year, month, day] = iso.split('-').map(Number);
  return { year: String(year), month: String(month), day: String(day) };
}
