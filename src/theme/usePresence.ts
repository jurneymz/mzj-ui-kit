import { useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface Presence {
  /** Keep it in the page: it is open, or still on its way out. */
  present: boolean;
  /** Closed by the app, and playing its way out. */
  closing: boolean;
  /** Call when the way out has finished. */
  finish: () => void;
}

/**
 * Lets something leave with an animation. The app only says `open`; this keeps the part in the page
 * until the animation has ended. With reduced motion there is no animation, so it leaves at once.
 *
 * Draw the part while `present`; give it a `leave` movement while `closing`; call `finish` from
 * its `onAnimationEnd`.
 */
export function usePresence(open: boolean): Presence {
  const reducedMotion = usePrefersReducedMotion();
  const [present, setPresent] = useState(open);
  if (open) {
    if (!present) setPresent(true);
  }
  let closing = present && !open;

  // With reduced motion there is no way out to play: it leaves at once.
  const leavesAtOnce = closing && reducedMotion;
  if (leavesAtOnce) {
    setPresent(false);
    closing = false;
  }

  const finish = () => setPresent(false);
  return { present, closing, finish };
}
