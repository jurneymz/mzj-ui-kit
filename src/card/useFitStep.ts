import { useLayoutEffect, useRef, useState } from 'react';
import { useMeasureAgain } from './useMeasureAgain';

interface Fit {
  /** The step this text needs by itself: 0 is the largest size. */
  own: number;
  /** What it was worked out for (the text and the width of its box). */
  madeFor: string;
}

/**
 * Finds the size at which a text fits its box. It starts at step 0 (the largest) and moves on one
 * step for as long as the text overflows; at the last step the box cuts the text off itself.
 * A smaller size is remembered together with what it was made for; for another text or another
 * width the search starts from the largest size again.
 *
 * `atLeast` is a step asked for from outside (the other cards of the grid use it): the text is
 * shown at that step or a later one, and `own` is what this text needs by itself.
 */
export function useFitStep<T extends HTMLElement>(text: string, lastStep: number, atLeast = 0) {
  const ref = useRef<T>(null);
  const [fit, setFit] = useState<Fit>({ own: 0, madeFor: '' });
  const { times, again } = useMeasureAgain();
  const step = Math.max(fit.own, atLeast);

  // Before the browser paints, so the larger size is never seen and then taken back.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const now = `${el.clientWidth}\n${text}`;

    // Made smaller for something else: that answer is old.
    const madeSmaller = fit.own > 0;
    const isOld = madeSmaller && fit.madeFor !== now;
    if (isOld) {
      setFit({ own: 0, madeFor: now });
      return;
    }

    if (step >= lastStep) return;
    const overflows = el.scrollHeight > el.clientHeight + 1;
    if (overflows) setFit({ own: step + 1, madeFor: now });
  }, [text, fit, step, lastStep, times]);

  // The box changed width without a render (the window got another width): measure again.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let before = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === before) return;
      before = el.clientWidth;
      again();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [again]);

  return { ref, step, own: fit.own };
}
