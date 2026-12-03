import { useLayoutEffect, useRef, useState } from 'react';

interface Shown {
  /** What the count was worked out for. */
  key: string;
  count: number;
  /** The row when items were taken away: in another row the count is worked out again. */
  row: string;
  /** Goes up when the row changes by itself (the window), so the measuring runs again. */
  round: number;
}

/** What decides how many items fit: the width of the row and the size and spacing of its text. */
function describe(row: HTMLElement) {
  const text = getComputedStyle(row);
  return [row.clientWidth, text.fontSize, text.letterSpacing, text.wordSpacing].join('/');
}

/**
 * How many of a row of items fit on one line. It starts with all of them and takes one away for
 * as long as the last child of the row (an item, or the "+2" after them) has dropped to a second
 * line.
 *
 * A count made smaller is remembered together with the row it was made smaller for; in another
 * row it starts with all of the items again.
 */
export function useVisibleCount<T extends HTMLElement>(key: string, total: number) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState<Shown>({ key, count: total, row: '', round: 0 });

  // Other items: from all of them again.
  let current = shown;
  if (shown.key !== key) {
    current = { key, count: total, row: '', round: shown.round };
    setShown(current);
  }
  const { count, row: fittedRow, round } = current;

  // Before the browser paints, so the second line is never seen.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const now = describe(row);

    // Items were taken away for another row: that answer is old.
    const tookAway = count < total;
    const forAnotherRow = fittedRow !== now;
    const isOld = tookAway && forAnotherRow;
    if (isOld) {
      setShown({ key, count: total, row: now, round });
      return;
    }

    if (count === 0) return;
    const first = row.firstElementChild as HTMLElement | null;
    const last = row.lastElementChild as HTMLElement | null;
    if (!first) return;
    if (!last) return;
    const wraps = last.offsetTop > first.offsetTop;
    if (wraps) setShown({ key, count: count - 1, row: now, round });
  }, [key, count, total, fittedRow, round]);

  // The row changed without a render (the window got another width, the text another size):
  // measure again. The first item stands for the text.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const again = () => setShown((last) => ({ ...last, round: last.round + 1 }));

    const observer = new ResizeObserver(again);
    observer.observe(row);
    const first = row.firstElementChild;
    if (first) observer.observe(first);
    return () => observer.disconnect();
  }, [key, total]);

  return { ref, count };
}
