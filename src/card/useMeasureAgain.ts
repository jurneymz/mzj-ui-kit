import { useLayoutEffect, useReducer, type RefObject } from 'react';

const count = (times: number) => times + 1;

/**
 * For a part that measures itself. Returns a number that goes up when the box changes without a
 * render (the window got another width, the text another size): put it in the dependencies of
 * the effect that measures, and it measures again.
 *
 * `describe` says what matters about the box ("320x48"); a change that leaves it the same is
 * ignored. The first thing in the box is watched too: it is where a change of text size shows.
 * `contents` is anything that puts other things in the box: with a new value they are watched.
 */
export function useMeasureAgain<Box extends HTMLElement>(
  ref: RefObject<Box | null>,
  describe: (box: Box) => string,
  contents: unknown = null,
): number {
  const [times, again] = useReducer(count, 0);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;

    let before = describe(box);
    const observer = new ResizeObserver(() => {
      const now = describe(box);
      if (now === before) return;
      before = now;
      again();
    });
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, [ref, describe, contents]);

  return times;
}
