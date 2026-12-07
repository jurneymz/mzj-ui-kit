/** What is typed into the three boxes of a `DateInput`, as text. */
export interface DateParts {
  year: string;
  month: string;
  day: string;
}

export const emptyDate: DateParts = { year: '', month: '', day: '' };

/**
 * The date as "YYYY-MM-DD", or "" while it is incomplete or not a real date (31 February).
 * Use it to validate and to send the value.
 */
export function toIsoDate({ year, month, day }: DateParts): string {
  const yearNumber = Number(year);
  const monthNumber = Number(month);
  const dayNumber = Number(day);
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
