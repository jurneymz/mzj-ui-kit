import { useLayoutEffect, useRef, useState } from 'react';
import { useMeasureAgain } from './useMeasureAgain';

interface Fit {
  /** The size this text needs by itself: 0 is the largest. */
  own: number;
  /** What it was worked out for (the text and the size of its room). */
  madeFor: string;
}

function sizeOf(room: HTMLElement) {
  return `${room.clientWidth}x${room.clientHeight}`;
}

/**
 * Fits a text into a room whose height is whatever is left over (the description of a card, under
 * a title of one or two lines). It works out how many lines the room holds at the size being
 * tried; if the text needs more, it tries the next smaller size; at the last size the text is cut
 * at that many lines.
 *
 * A smaller size is remembered together with what it was made for; for another text or a room of
 * another size the search starts from the largest size again. `around` is whatever else changes
 * the room (the size of the title above): when it changes, the room is measured again.
 *
 * `roomRef` goes on the box with the height, `textRef` on the text inside it. The number of lines
 * is set on the text element itself, because it is only known once the browser has laid it out.
 */
export function useFitLines(text: string, lastStep: number, atLeast = 0, around: unknown = null) {
  const roomRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fit, setFit] = useState<Fit>({ own: 0, madeFor: '' });
  const { times, again } = useMeasureAgain();
  // The other cards of the grid may ask for a smaller size than this text needs by itself.
  const step = Math.max(fit.own, atLeast);

  // Before the browser paints, so a size that does not fit is never seen.
  useLayoutEffect(() => {
    const room = roomRef.current;
    const words = textRef.current;
    if (!room) return;
    if (!words) return;
    const now = `${sizeOf(room)}\n${text}`;

    // Made smaller for something else: that answer is old.
    const madeSmaller = fit.own > 0;
    const isOld = madeSmaller && fit.madeFor !== now;
    if (isOld) {
      setFit({ own: 0, madeFor: now });
      return;
    }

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
    if (shrinks) setFit({ own: step + 1, madeFor: now });
  }, [text, fit, step, lastStep, times, around]);

  // The room changed size without a render (the window got another width): measure again.
  useLayoutEffect(() => {
    const room = roomRef.current;
    if (!room) return;

    let before = sizeOf(room);
    const observer = new ResizeObserver(() => {
      const now = sizeOf(room);
      if (now === before) return;
      before = now;
      again();
    });
    observer.observe(room);
    return () => observer.disconnect();
  }, [again]);

  return { roomRef, textRef, step, own: fit.own };
}
