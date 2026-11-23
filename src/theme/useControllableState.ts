import { useCallback, useState } from 'react';

/**
 * State that the parent may own. With `value` the parent is in charge (controlled) and this only reports
 * changes; without it the component keeps the value itself, starting from `defaultValue` (uncontrolled).
 * Returns the current value and a setter, like `useState`.
 */
export function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = useCallback(
    (next: T) => {
      setInner(next);
      onChange?.(next);
    },
    [onChange],
  );
  return [current, set];
}
