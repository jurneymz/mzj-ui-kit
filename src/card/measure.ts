/** What `useVisibleCount` reads from the page. Plain functions of an element: no React here. */

/** What decides how many items fit a row: its width and the size and spacing of its text. */
export function rowOf(row: HTMLElement): string {
  const text = getComputedStyle(row);
  return [row.clientWidth, text.fontSize, text.letterSpacing, text.wordSpacing].join('/');
}

/** Whether the last thing in a row has dropped to a second line. */
export function wrapsToSecondLine(row: HTMLElement): boolean {
  const first = row.firstElementChild as HTMLElement | null;
  const last = row.lastElementChild as HTMLElement | null;
  if (!first) return false;
  if (!last) return false;
  return last.offsetTop > first.offsetTop;
}
