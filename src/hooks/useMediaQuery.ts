import { useCallback, useSyncExternalStore } from 'react';

/** On a server nothing is known about the screen or the person: the query is taken as not matching. */
const onServer = () => false;

/**
 * Whether a media query matches, such as `(max-width: 768px)`. It follows the window while the
 * page is open. Read through React (not `matchMedia` in the middle of a render), so every part
 * of the page sees the same answer in one render.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );
  const now = () => window.matchMedia(query).matches;

  return useSyncExternalStore(subscribe, now, onServer);
}
