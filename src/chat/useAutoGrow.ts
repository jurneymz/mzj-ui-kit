import { useLayoutEffect, useRef } from 'react';

/**
 * Makes a textarea as tall as its text, up to `maxRows` lines; beyond that it scrolls.
 * Returns the ref to put on the textarea. `value` is what is in it, so the height follows every change.
 */
export function useAutoGrow(value: string, maxRows: number) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const style = getComputedStyle(el);
    const px = (property: string) => parseFloat(style.getPropertyValue(property));
    const borders = px('border-top-width') + px('border-bottom-width');
    const padding = px('padding-top') + px('padding-bottom');

    el.style.height = 'auto'; // let it shrink before measuring
    const fitsText = el.scrollHeight + borders;
    const tallest = px('line-height') * maxRows + padding + borders;
    el.style.height = `${Math.min(fitsText, tallest)}px`;
  }, [value, maxRows]);

  return ref;
}
