import { useRef, useState } from 'react';
import { useLayoutEffectInBrowser } from '@/hooks/useLayoutEffectInBrowser';
import { isOutdated, notShrunk } from './fit';
import { rowOf, wrapsToSecondLine } from './measure';
import { useMeasureAgain } from './useMeasureAgain';

/**
 * How many of a row of items fit on one line. It starts with all of them and takes one away for
 * as long as the last thing in the row (an item, or the "+2" after them) has dropped to a second
 * line. For other items (`key`) or another row it starts with all of them again.
 */
export function useVisibleCount<T extends HTMLElement>(key: string, total: number) {
  const ref = useRef<T>(null);
  // `own`: how many items were taken away.
  const [fit, setFit] = useState(notShrunk);
  const times = useMeasureAgain(ref, rowOf, key);
  const count = Math.max(0, total - fit.own);

  // Before the browser paints, so the second line is never seen.
  useLayoutEffectInBrowser(() => {
    const row = ref.current;
    if (!row) return;

    const now = `${rowOf(row)}\n${key}`;
    if (isOutdated(fit, now)) {
      setFit({ own: 0, madeFor: now });
      return;
    }

    if (count === 0) return;
    if (wrapsToSecondLine(row)) setFit({ own: fit.own + 1, madeFor: now });
  }, [key, fit, count, times]);

  return { ref, count };
}
