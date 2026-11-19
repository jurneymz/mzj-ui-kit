import type { Ref } from 'react';

/** Hands `node` to a ref of either kind (callback or object). Does nothing when there is no ref. */
export function assignRef<T>(ref: Ref<T> | undefined, node: T | null): void {
  if (typeof ref === 'function') {
    ref(node);
    return;
  }
  if (ref) ref.current = node;
}

/** One callback ref that feeds several refs, e.g. a component's own ref and the one passed by the caller. */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) assignRef(ref, node);
  };
}

/** Space-separated id list for aria-describedby and friends. Skips empty entries; undefined when none are left. */
export function joinIds(...ids: (string | false | null | undefined)[]): string | undefined {
  const present = ids.filter(Boolean);
  if (present.length === 0) return undefined;
  return present.join(' ');
}
