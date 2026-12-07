import { useEffect, useRef } from 'react';

/**
 * The newest value of a prop, for a function that runs long after the render that made it
 * (an upload that takes minutes, an answer that is still being written). Read `.current` inside
 * that function, never while rendering. The box itself is the same one on every render.
 */
export function useLatest<Value>(value: Value) {
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  });
  return latest;
}
