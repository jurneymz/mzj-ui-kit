import { useLayoutEffect, useRef, useState } from 'react';
import { useMeasureAgain } from './useMeasureAgain';

interface Shown {
  count: number;
  /** What the count was worked out for (the items and the row they are in). */
  madeFor: string;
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
 * A smaller count is remembered together with what it was made for; for other items (`key`) or
 * another row it starts with all of the items again.
 */
export function useVisibleCount<T extends HTMLElement>(key: string, total: number) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState<Shown>({ count: total, madeFor: '' });
  const { times, again } = useMeasureAgain();
  // Never more than there are: the items may have become fewer since the count was made.
  const count = Math.min(shown.count, total);

  // Before the browser paints, so the second line is never seen.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const now = `${describe(row)}\n${key}`;

    // Items were taken away for something else: that answer is old.
    const tookAway = shown.count !== total;
    const isOld = tookAway && shown.madeFor !== now;
    if (isOld) {
      setShown({ count: total, madeFor: now });
      return;
    }

    if (count === 0) return;
    const first = row.firstElementChild as HTMLElement | null;
    const last = row.lastElementChild as HTMLElement | null;
    if (!first) return;
    if (!last) return;
    const wraps = last.offsetTop > first.offsetTop;
    if (wraps) setShown({ count: count - 1, madeFor: now });
  }, [key, total, shown, count, times]);

  // The row changed without a render (the window got another width, the text another size):
  // measure again. The first item stands for the text.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;

    const first = row.firstElementChild as HTMLElement | null;
    const measure = () => `${describe(row)}/${first ? first.offsetWidth : 0}`;

    let before = measure();
    const observer = new ResizeObserver(() => {
      const now = measure();
      if (now === before) return;
      before = now;
      again();
    });
    observer.observe(row);
    if (first) observer.observe(first);
    return () => observer.disconnect();
  }, [key, total, again]);

  return { ref, count };
}
