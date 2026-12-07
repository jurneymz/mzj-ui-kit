import { useLayoutEffect, useRef, useState } from 'react';
import { isOutdated, notShrunk } from './fit';
import { linesNeeded, linesThatFit, showLines, sizeOf } from './measure';
import { useMeasureAgain } from './useMeasureAgain';

/**
 * Fits a text into a room whose height is whatever is left over (the description of a card, under
 * a title of one or two lines).
 *
 *   1. It shows as many lines as the room holds.
 *   2. If the text needs more, it tries the next smaller size.
 *   3. At the last size the text is cut at the lines that fit.
 *
 * For another text or a room of another size it starts from the largest size again. `around` is
 * whatever else changes the room (the size of the title above): with a new value the room is
 * measured again.
 *
 * `roomRef` goes on the box with the height, `textRef` on the text inside it.
 */
export function useFitLines(text: string, lastStep: number, atLeast = 0, around: unknown = null) {
  const roomRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fit, setFit] = useState(notShrunk);
  const times = useMeasureAgain(roomRef, sizeOf);
  // The other cards of the grid may ask for a smaller size than this text needs by itself.
  const step = Math.max(fit.own, atLeast);

  // Before the browser paints, so a size that does not fit is never seen.
  useLayoutEffect(() => {
    const room = roomRef.current;
    const words = textRef.current;
    if (!room) return;
    if (!words) return;

    const now = `${sizeOf(room)}\n${text}`;
    if (isOutdated(fit, now)) {
      setFit({ own: 0, madeFor: now });
      return;
    }

    const needed = linesNeeded(words);
    const fits = linesThatFit(room, words);
    showLines(words, fits);

    if (needed <= fits) return;
    if (step >= lastStep) return;
    setFit({ own: step + 1, madeFor: now });
  }, [text, fit, step, lastStep, times, around]);

  return { roomRef, textRef, step, own: fit.own };
}
