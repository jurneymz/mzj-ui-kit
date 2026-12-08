import { useReducer, type RefObject } from 'react';
import { useLayoutEffectInBrowser } from '@/hooks/useLayoutEffectInBrowser';

const count = (times: number) => times + 1;

/**
 * For a part that measures itself. Returns a number that goes up when the box changes without a
 * render (the window got another width, the text another size): put it in the dependencies of
 * the effect that measures, and it measures again.
 *
 * It also goes up when a web font has loaded: the same words then take another width.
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

  useLayoutEffectInBrowser(() => {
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
    // A web font that arrives makes the words wider or narrower without changing the box.
    document.fonts.addEventListener('loadingdone', again);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', again);
    };
  }, [ref, describe, contents]);

  return times;
}
