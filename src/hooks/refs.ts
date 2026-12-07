import type { Ref } from 'react';

/** Hands `node` to a ref of either kind (callback or object). Does nothing when there is no ref. */
export function assignRef<T>(ref: Ref<T> | undefined, node: T | null): void {
  if (typeof ref === 'function') {
    ref(node);
    return;
  }
  if (ref) ref.current = node;
}

/** Space-separated id list for aria-describedby and friends. Skips empty entries; undefined when none are left. */
export function joinIds(...ids: (string | false | null | undefined)[]): string | undefined {
  const present = ids.filter(Boolean);
  if (present.length === 0) return undefined;
  return present.join(' ');
}
