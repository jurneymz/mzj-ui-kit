/** The keyboard of a row or a column of things of which one has the focus: tabs, a menu, a list. */

/** Past the last one comes the first, before the first the last. */
export function wrapAround(index: number, last: number): number {
  if (index > last) return 0;
  if (index < 0) return last;
  return index;
}

/**
 * Where a key takes the focus: the arrows to the one beside (round the ends), Home and End to the
 * first and the last. -1 when the key does not move it.
 * In a `row` the arrows are Left and Right, in a `column` Up and Down.
 */
export function rovingIndex(
  key: string,
  index: number,
  last: number,
  direction: 'row' | 'column',
): number {
  let forward = 'ArrowRight';
  let back = 'ArrowLeft';
  if (direction === 'column') {
    forward = 'ArrowDown';
    back = 'ArrowUp';
  }
  if (key === forward) return wrapAround(index + 1, last);
  if (key === back) return wrapAround(index - 1, last);
  if (key === 'Home') return 0;
  if (key === 'End') return last;
  return -1;
}
