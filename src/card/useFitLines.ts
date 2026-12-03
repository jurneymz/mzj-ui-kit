import { useLayoutEffect, useRef, useState } from 'react';

interface Fit {
  /** The text this was worked out for. */
  text: string;
  /** The size this text needs by itself: 0 is the largest. */
  own: number;
  /** The size of the room when `own` was worked out: in another room it is worked out again. */
  room: string;
  /** Goes up when the room changes size by itself (the window), so the measuring runs again. */
  round: number;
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
 * A size made smaller is remembered together with the room it was made smaller for; in a room of
 * another size the search starts from the largest size again. `around` is whatever else changes
 * the room (the size of the title above): when it changes, the room is measured again.
 *
 * `roomRef` goes on the box with the height, `textRef` on the text inside it. The number of lines
 * is set on the text element itself, because it is only known once the browser has laid it out.
 */
export function useFitLines(text: string, lastStep: number, atLeast = 0, around: unknown = null) {
  const roomRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fit, setFit] = useState<Fit>({ text, own: 0, room: '', round: 0 });

  // Another text: from the largest size again.
  let current = fit;
  if (fit.text !== text) {
    current = { text, own: 0, room: '', round: fit.round };
    setFit(current);
  }
  const { own, room: fittedRoom, round } = current;
  // The other cards of the grid may ask for a smaller size than this text needs by itself.
  const step = Math.max(own, atLeast);

  // Before the browser paints, so a size that does not fit is never seen.
  useLayoutEffect(() => {
    const room = roomRef.current;
    const words = textRef.current;
    if (!room) return;
    if (!words) return;
    const size = sizeOf(room);

    // Made smaller for a room of another size: that answer is old.
    const madeSmaller = own > 0;
    const forAnotherRoom = fittedRoom !== size;
    const isOld = madeSmaller && forAnotherRoom;
    if (isOld) {
      setFit({ text, own: 0, room: size, round });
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
    if (shrinks) setFit({ text, own: step + 1, room: size, round });
  }, [text, own, fittedRoom, step, lastStep, round, around]);

  // The room changed size without a render (the window got another width): measure again.
  useLayoutEffect(() => {
    const room = roomRef.current;
    if (!room) return;

    let before = sizeOf(room);
    const observer = new ResizeObserver(() => {
      const now = sizeOf(room);
      if (now === before) return;
      before = now;
      setFit((last) => ({ ...last, round: last.round + 1 }));
    });
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  return { roomRef, textRef, step, own };
}
