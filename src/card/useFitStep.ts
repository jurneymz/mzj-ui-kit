import { useLayoutEffect, useRef, useState } from 'react';
import { isOutdated, notShrunk } from './fit';
import { overflows, widthOf } from './measure';
import { useMeasureAgain } from './useMeasureAgain';

/**
 * Finds the size at which a text fits its box. It starts at step 0 (the largest) and moves on one
 * step for as long as the text overflows; at the last step the box cuts the text off itself.
 * For another text or another width it starts from the largest size again.
 *
 * `atLeast` is a step asked for from outside (the other cards of the grid use it): the text is
 * shown at that step or a later one, and `own` is what this text needs by itself.
 */
export function useFitStep<T extends HTMLElement>(text: string, lastStep: number, atLeast = 0) {
  const ref = useRef<T>(null);
  const [fit, setFit] = useState(notShrunk);
  const times = useMeasureAgain(ref, widthOf);
  const step = Math.max(fit.own, atLeast);

  // Before the browser paints, so the larger size is never seen and then taken back.
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;

    const now = `${widthOf(box)}\n${text}`;
    if (isOutdated(fit, now)) {
      setFit({ own: 0, madeFor: now });
      return;
    }

    if (step >= lastStep) return;
    if (overflows(box)) setFit({ own: step + 1, madeFor: now });
  }, [text, fit, step, lastStep, times]);

  return { ref, step, own: fit.own };
}
