import { useLayoutEffect, useRef, useState } from 'react';

interface Fit {
  /** The text the step was worked out for. */
  text: string;
  /** The step this text needs by itself: 0 is the largest size. */
  own: number;
  /** Goes up each time the search starts again, so the measuring runs again. */
  round: number;
}

/**
 * Finds the size at which a text fits its box. It starts at step 0 (the largest) and moves on one
 * step for as long as the text overflows; at the last step the box cuts the text off itself.
 * The search starts again when the text changes or the box gets another width.
 *
 * `atLeast` is a step asked for from outside (the other cards of the grid use it): the text is
 * shown at that step or a later one, and `own` is what this text needs by itself.
 */
export function useFitStep<T extends HTMLElement>(text: string, lastStep: number, atLeast = 0) {
  const ref = useRef<T>(null);
  const [fit, setFit] = useState<Fit>({ text, own: 0, round: 0 });

  // Another text: from the largest size again.
  let current = fit;
  if (fit.text !== text) {
    current = { text, own: 0, round: fit.round + 1 };
    setFit(current);
  }
  const { own, round } = current;
  const step = Math.max(own, atLeast);

  // Before the browser paints, so the larger size is never seen and then taken back.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (step >= lastStep) return;
    const overflows = el.scrollHeight > el.clientHeight + 1;
    if (overflows) setFit({ text, own: step + 1, round });
  }, [text, step, lastStep, round]);

  // Another width wraps the text differently: from the largest size again.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      setFit((before) => ({ text: before.text, own: 0, round: before.round + 1 }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, step, own };
}
