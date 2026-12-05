import { useReducer } from 'react';

const count = (times: number) => times + 1;

/**
 * For a part that measures itself: `again()` asks for the measuring to run once more, when
 * something changed size without a render (the window). Put `times` in the effect's dependencies.
 */
export function useMeasureAgain() {
  const [times, again] = useReducer(count, 0);
  return { times, again };
}
