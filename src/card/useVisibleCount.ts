import { useLayoutEffect, useRef, useState } from 'react';

interface Shown {
  /** What the count was worked out for. */
  key: string;
  count: number;
  /** Goes up each time the row is measured from the start, so the measuring runs again. */
  round: number;
}

/**
 * How many of a row of items fit on one line. It starts with all of them and takes one away for
 * as long as the last child of the row (an item, or the "+2" after them) has dropped to a second
 * line. It starts again when the items change (`key`) or the row gets another width.
 */
export function useVisibleCount<T extends HTMLElement>(key: string, total: number) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState<Shown>({ key, count: total, round: 0 });

  // Other items: from all of them again.
  let count = shown.count;
  if (shown.key !== key) {
    count = total;
    setShown({ key, count, round: shown.round + 1 });
  }

  // Before the browser paints, so the second line is never seen.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    if (count === 0) return;
    const first = row.firstElementChild as HTMLElement | null;
    const last = row.lastElementChild as HTMLElement | null;
    if (!first) return;
    if (!last) return;
    const wraps = last.offsetTop > first.offsetTop;
    if (wraps) setShown({ key, count: count - 1, round: shown.round });
  }, [key, count, shown.round]);

  // Another width of the row, or of the text in it (larger text, wider letter spacing): from all
  // of them again. The first item stands for the text: it is there at every count but zero.
  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;
    const first = row.firstElementChild as HTMLElement | null;
    const measure = () => `${row.clientWidth}/${first ? first.offsetWidth : 0}`;

    let before = measure();
    const observer = new ResizeObserver(() => {
      const now = measure();
      if (now === before) return;
      before = now;
      setShown((shownBefore) => ({
        key: shownBefore.key,
        count: total,
        round: shownBefore.round + 1,
      }));
    });
    observer.observe(row);
    if (first) observer.observe(first);
    return () => observer.disconnect();
  }, [key, total]);

  return { ref, count };
}
