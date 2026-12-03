import { useLayoutEffect, useRef, useState } from 'react';

interface Fit {
  /** The text the step was worked out for. */
  text: string;
  /** The step this text needs by itself: 0 is the largest size. */
  own: number;
  /** The width of the box when `own` was worked out: at another width it is worked out again. */
  width: number;
  /** Goes up when the box changes width by itself (the window), so the measuring runs again. */
  round: number;
}

/**
 * Finds the size at which a text fits its box. It starts at step 0 (the largest) and moves on one
 * step for as long as the text overflows; at the last step the box cuts the text off itself.
 *
 * A size made smaller is remembered together with the width it was made smaller for; at another
 * width the search starts from the largest size again.
 *
 * `atLeast` is a step asked for from outside (the other cards of the grid use it): the text is
 * shown at that step or a later one, and `own` is what this text needs by itself.
 */
export function useFitStep<T extends HTMLElement>(text: string, lastStep: number, atLeast = 0) {
  const ref = useRef<T>(null);
  const [fit, setFit] = useState<Fit>({ text, own: 0, width: 0, round: 0 });

  // Another text: from the largest size again.
  let current = fit;
  if (fit.text !== text) {
    current = { text, own: 0, width: 0, round: fit.round };
    setFit(current);
  }
  const { own, width: fittedWidth, round } = current;
  const step = Math.max(own, atLeast);

  // Before the browser paints, so the larger size is never seen and then taken back.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const width = el.clientWidth;

    // Made smaller for a box of another width: that answer is old.
    const madeSmaller = own > 0;
    const forAnotherWidth = fittedWidth !== width;
    const isOld = madeSmaller && forAnotherWidth;
    if (isOld) {
      setFit({ text, own: 0, width, round });
      return;
    }

    if (step >= lastStep) return;
    const overflows = el.scrollHeight > el.clientHeight + 1;
    if (overflows) setFit({ text, own: step + 1, width, round });
  }, [text, own, fittedWidth, step, lastStep, round]);

  // The box changed width without a render (the window got another width): measure again.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let before = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === before) return;
      before = el.clientWidth;
      setFit((last) => ({ ...last, round: last.round + 1 }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, step, own };
}
