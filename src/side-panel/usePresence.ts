import { useState } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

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
 */
export function usePresence(open: boolean): Presence {
  const [present, setPresent] = useState(open);
  if (open) {
    if (!present) setPresent(true);
  }
  let closing = present && !open;

  // With reduced motion there is no way out to play: it leaves at once.
  // (Never on the server: nothing is closing on the first render.)
  if (closing) {
    if (window.matchMedia(REDUCED_MOTION).matches) {
      setPresent(false);
      closing = false;
    }
  }

  const finish = () => setPresent(false);
  return { present, closing, finish };
}
