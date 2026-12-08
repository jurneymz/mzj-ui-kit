import { useRef } from 'react';
import { useLayoutEffectInBrowser } from '@/hooks/useLayoutEffectInBrowser';

/** A length of the box in pixels: `px(box, 'padding-top')`. */
function px(box: HTMLElement, property: string): number {
  return parseFloat(getComputedStyle(box).getPropertyValue(property));
}
const bordersOf = (box: HTMLElement) =>
  px(box, 'border-top-width') + px(box, 'border-bottom-width');
const paddingOf = (box: HTMLElement) => px(box, 'padding-top') + px(box, 'padding-bottom');

/** The height at which all of the text shows. The box is let go first, so it can also shrink. */
function heightOfText(box: HTMLTextAreaElement): number {
  box.style.height = 'auto';
  return box.scrollHeight + bordersOf(box);
}

/** The height of that many lines of text. */
function heightOfRows(box: HTMLTextAreaElement, rows: number): number {
  return px(box, 'line-height') * rows + paddingOf(box) + bordersOf(box);
}

/**
 * Makes a textarea as tall as its text, up to `maxRows` lines; beyond that it scrolls.
 * Returns the ref to put on the textarea. `value` is what is in it, so the height follows every change.
 */
export function useAutoGrow(value: string, maxRows: number) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffectInBrowser(() => {
    const box = ref.current;
    if (!box) return;
    const height = Math.min(heightOfText(box), heightOfRows(box, maxRows));
    box.style.height = `${height}px`;
  }, [value, maxRows]);

  return ref;
}
