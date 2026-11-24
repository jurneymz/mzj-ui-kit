import { useEffect, useRef } from 'react';

/**
 * For a field made of several inputs (a date, a range). On a failed submit React Hook Form focuses
 * the field through the `ref` it gave; this sends that focus to the first input inside the wrapper.
 * Returns the ref to put on the wrapper.
 */
export function useFocusTarget(register: (target: { focus: () => void }) => void) {
  const wrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    register({
      focus: () => {
        const first = wrapper.current?.querySelector<HTMLElement>(
          'input:not([type="hidden"]):not(:disabled)',
        );
        first?.focus();
      },
    });
  });

  return wrapper;
}
