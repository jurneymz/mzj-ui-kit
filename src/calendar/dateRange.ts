/** Two days as "YYYY-MM-DD". Either may be "" while the range is not complete. */
export interface DateRange {
  start: string;
  end: string;
}

export const emptyRange: DateRange = { start: '', end: '' };

/**
 * What a range becomes when a day is picked.
 * The first pick is the start. The second is the end, unless it is before the start: then it
 * becomes the new start. A pick on a complete range starts over.
 */
export function pickDay(range: DateRange, day: string): DateRange {
  const startingOver = !range.start || Boolean(range.end);
  if (startingOver) return { start: day, end: '' };
  if (day < range.start) return { start: day, end: '' };
  return { start: range.start, end: day };
}
