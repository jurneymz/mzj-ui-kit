import { useMediaQuery } from '../hooks/useMediaQuery';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Whether the person asked for reduced motion. It follows the setting while the page is open.
 * On a server nothing is known about the person: motion is taken as allowed.
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION);
}
