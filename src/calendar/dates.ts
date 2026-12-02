/**
 * Dates as "YYYY-MM-DD" text, so they compare with < and > and never shift with a time zone.
 * Everything here is plain arithmetic: no state, no locale except where a language is passed in.
 */

const pad = (value: number, length: number) => String(value).padStart(length, '0');

/** A JavaScript date at midnight UTC, the one representation the arithmetic below uses. */
function toDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCFullYear(year); // years 0 to 99 would otherwise be read as 1900 to 1999
  return date;
}

function fromDate(date: Date) {
  const year = pad(date.getUTCFullYear(), 4);
  return `${year}-${pad(date.getUTCMonth() + 1, 2)}-${pad(date.getUTCDate(), 2)}`;
}

/** Today where the person is, not in UTC. */
export function todayIso() {
  const now = new Date();
  return `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1, 2)}-${pad(now.getDate(), 2)}`;
}

export const yearOf = (iso: string) => Number(iso.slice(0, 4));
export const monthOf = (iso: string) => Number(iso.slice(5, 7));
export const dayOf = (iso: string) => Number(iso.slice(8, 10));

export function addDays(iso: string, days: number) {
  const date = toDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return fromDate(date);
}

/** The same day in another month. The 31st becomes the last day of a shorter month. */
export function addMonths(iso: string, months: number) {
  const first = toDate(`${iso.slice(0, 7)}-01`);
  first.setUTCMonth(first.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0));
  first.setUTCDate(Math.min(dayOf(iso), lastDay.getUTCDate()));
  return fromDate(first);
}

/** The same month and day in another year. */
export function withYear(iso: string, year: number) {
  return addMonths(iso, (year - yearOf(iso)) * 12);
}

/** 0 for Sunday to 6 for Saturday. */
export const weekdayOf = (iso: string) => toDate(iso).getUTCDay();

/**
 * The month that contains `iso`, as rows of seven for a table. Weeks start on Sunday.
 * A cell outside the month is `null`.
 */
export function monthWeeks(iso: string): (string | null)[][] {
  const first = `${iso.slice(0, 7)}-01`;
  const month = monthOf(first);
  const cells: (string | null)[] = Array.from({ length: weekdayOf(first) }, () => null);
  for (let day = first; monthOf(day) === month; day = addDays(day, 1)) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let start = 0; start < cells.length; start += 7) weeks.push(cells.slice(start, start + 7));
  return weeks;
}

/** Keeps a day inside the allowed span. An empty limit means "no limit". */
export function clampDay(iso: string, min: string, max: string) {
  if (min) {
    if (iso < min) return min;
  }
  if (max) {
    if (iso > max) return max;
  }
  return iso;
}

export const isOutside = (iso: string, min: string, max: string) =>
  Boolean((min && iso < min) || (max && iso > max));

/* ---------- words, by language ---------- */

const utc = { timeZone: 'UTC' } as const;

/** "Sun" ... "Sat" / 日 ... 土, Sunday first. */
export function weekdayNames(lang: string) {
  const format = new Intl.DateTimeFormat(lang, { weekday: 'short', ...utc });
  // 5 January 2020 was a Sunday.
  return [0, 1, 2, 3, 4, 5, 6].map((offset) =>
    format.format(toDate(addDays('2020-01-05', offset))),
  );
}

/** "Feb" / 2月: short, so every month fits the same narrow space between the two buttons. */
export function monthName(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang, { month: 'short', ...utc }).format(toDate(iso));
}

/** "February 2025" / 2025年2月: the name of the table. */
export function monthAndYear(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', ...utc }).format(
    toDate(iso),
  );
}

/** "Tuesday, February 18, 2025" / 2025年2月18日火曜日: what a screen reader says for a day. */
export function fullDate(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang, { dateStyle: 'full', ...utc }).format(toDate(iso));
}

/** "2025" in English, 2025年(令和7年) in Japanese, as DADS writes the years of a calendar. */
export function yearName(year: number, lang: string) {
  if (!lang.startsWith('ja')) return String(year);
  const era = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', {
    era: 'long',
    year: 'numeric',
    ...utc,
  });
  return `${year}年(${era.format(toDate(`${pad(year, 4)}-07-01`))})`;
}
