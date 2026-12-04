import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}
const now = () => window.matchMedia(QUERY).matches;
/** On a server nothing is known about the person: motion is taken as allowed. */
const onServer = () => false;

/**
 * Whether the person asked for reduced motion. It follows the setting while the page is open.
 * Read through React (not `matchMedia` in the middle of a render), so every part of the page
 * sees the same answer in one render.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, now, onServer);
}
