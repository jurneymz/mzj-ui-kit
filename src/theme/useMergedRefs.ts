import { useCallback, type Ref } from 'react';
import { assignRef } from './refs';

/**
 * One ref that feeds two: usually the component's own ref and the one passed in by the caller.
 * The returned function stays the same between renders, so React does not detach and re-attach
 * the element on every render.
 */
export function useMergedRefs<T>(first: Ref<T> | undefined, second: Ref<T> | undefined) {
  return useCallback(
    (node: T | null) => {
      assignRef(first, node);
      assignRef(second, node);
    },
    [first, second],
  );
}
