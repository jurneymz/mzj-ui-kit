/**
 * How far something was made smaller to fit, and what it was made smaller for.
 * `own` counts the steps down from the start (0: not made smaller). `madeFor` describes the text
 * and the box at that moment; when they are no longer the same, the answer is old.
 */
export interface Fit {
  own: number;
  madeFor: string;
}

/** Nothing made smaller yet. */
export const notShrunk: Fit = { own: 0, madeFor: '' };

/** Whether it was made smaller for something else than what is there now. */
export function isOutdated(fit: Fit, now: string): boolean {
  if (fit.own === 0) return false;
  return fit.madeFor !== now;
}
