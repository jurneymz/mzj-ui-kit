/** What the hooks of a card read from the page. Plain functions of an element: no React here. */

/** The size of a box, as text to compare: "320x48". */
export function sizeOf(box: HTMLElement): string {
  return `${box.clientWidth}x${box.clientHeight}`;
}

/** The width of a box, as text to compare. */
export function widthOf(box: HTMLElement): string {
  return String(box.clientWidth);
}

/** Whether the text of a box is taller than the box. */
export function overflows(box: HTMLElement): boolean {
  return box.scrollHeight > box.clientHeight + 1;
}

function lineHeightOf(words: HTMLElement): number {
  return parseFloat(getComputedStyle(words).lineHeight);
}

/** How many whole lines of `words` the room holds. */
export function linesThatFit(room: HTMLElement, words: HTMLElement): number {
  return Math.floor((room.clientHeight + 1) / lineHeightOf(words));
}

/** How many lines the whole text takes, cut or not. */
export function linesNeeded(words: HTMLElement): number {
  return Math.ceil((words.scrollHeight - 1) / lineHeightOf(words));
}

/**
 * Shows that many lines of the text and ends the last one in an ellipsis. With no room for even
 * one line the text is kept out of sight, not shown as a sliver.
 */
export function showLines(words: HTMLElement, count: number) {
  if (count < 1) {
    words.style.setProperty('visibility', 'hidden');
    return;
  }
  words.style.setProperty('visibility', 'visible');
  words.style.setProperty('-webkit-line-clamp', String(count));
}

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
