import { useLayoutEffect, useRef, useState } from 'react';

interface Fit {
  /** The text this was worked out for. */
  text: string;
  /** The size this text needs by itself: 0 is the largest. */
  own: number;
  /** Goes up each time the search starts again, so the measuring runs again. */
  round: number;
}

/**
 * Fits a text into a room whose height is whatever is left over (the description of a card, under
 * a title of one, two or three lines). It works out how many lines the room holds at the size
 * being tried; if the text needs more, it tries the next smaller size; at the last size the text
 * is cut at that many lines. It starts again when the text or the size of the room changes.
 *
 * `roomRef` goes on the box with the height, `textRef` on the text inside it. The number of lines
 * is set on the text element itself, because it is only known once the browser has laid it out.
 */
export function useFitLines(text: string, lastStep: number, atLeast = 0) {
  const roomRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fit, setFit] = useState<Fit>({ text, own: 0, round: 0 });

  // Another text: from the largest size again.
  let current = fit;
  if (fit.text !== text) {
    current = { text, own: 0, round: fit.round + 1 };
    setFit(current);
  }
  const { own, round } = current;
  // The other cards of the grid may ask for a smaller size than this text needs by itself.
  const step = Math.max(own, atLeast);

  // Before the browser paints, so a size that does not fit is never seen.
  useLayoutEffect(() => {
    const room = roomRef.current;
    const words = textRef.current;
    if (!room) return;
    if (!words) return;

    const lineHeight = parseFloat(getComputedStyle(words).lineHeight);
    const whole = Math.floor((room.clientHeight + 1) / lineHeight);
    // No room for even one line: the text is kept out of sight, not shown as a sliver.
    words.style.setProperty('visibility', whole < 1 ? 'hidden' : 'visible');
    const holds = Math.max(1, whole);
    // The height of the whole text, cut or not.
    const needs = Math.ceil((words.scrollHeight - 1) / lineHeight);

    words.style.setProperty('-webkit-line-clamp', String(holds));

    // Too long for the room, and a smaller size is left to try.
    const shrinks = needs > holds && step < lastStep;
    if (shrinks) setFit({ text, own: step + 1, round });
  }, [text, step, round, lastStep]);

  // Another size of the room (the title above took another line, the card another width): again.
  useLayoutEffect(() => {
    const room = roomRef.current;
    if (!room) return;
    const measure = () => `${room.clientWidth}x${room.clientHeight}`;

    let before = measure();
    const observer = new ResizeObserver(() => {
      const now = measure();
      if (now === before) return;
      before = now;
      setFit((last) => ({ text: last.text, own: 0, round: last.round + 1 }));
    });
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  return { roomRef, textRef, step, own };
}
