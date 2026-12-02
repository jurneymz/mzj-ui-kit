/** A run of text that is the same in both versions, only in the old one, or only in the new one. */
export interface DiffPiece {
  kind: 'same' | 'removed' | 'added';
  text: string;
}

/**
 * Cuts text into the units that are compared: words where the language has them (with the browser's
 * own word boundaries, which also work for Japanese), single characters otherwise.
 */
function unitsOf(text: string, lang: string): string[] {
  if (typeof Intl.Segmenter !== 'function') return Array.from(text);
  const segmenter = new Intl.Segmenter(lang, { granularity: 'word' });
  return Array.from(segmenter.segment(text), (piece) => piece.segment);
}

/**
 * What changed between two short texts, as runs to show one after another.
 * It keeps the longest sequence of units the two have in common and marks the rest as removed or added.
 * Meant for a sentence or a paragraph: the work grows with the product of the two lengths.
 */
export function diffText(before: string, after: string, lang: string): DiffPiece[] {
  const old = unitsOf(before, lang);
  const next = unitsOf(after, lang);

  // common[i][j]: how many units the ends old[i..] and next[j..] have in common.
  const common = Array.from({ length: old.length + 1 }, () =>
    new Array<number>(next.length + 1).fill(0),
  );
  for (let i = old.length - 1; i >= 0; i -= 1) {
    for (let j = next.length - 1; j >= 0; j -= 1) {
      common[i][j] =
        old[i] === next[j]
          ? common[i + 1][j + 1] + 1
          : Math.max(common[i + 1][j], common[i][j + 1]);
    }
  }

  const pieces: DiffPiece[] = [];
  /** Adds to the last run when it is of the same kind, so neighbours read as one. */
  const push = (kind: DiffPiece['kind'], text: string) => {
    const last = pieces[pieces.length - 1];
    if (last === undefined) {
      pieces.push({ kind, text });
      return;
    }
    if (last.kind !== kind) {
      pieces.push({ kind, text });
      return;
    }
    last.text += text;
  };

  let i = 0;
  let j = 0;
  while (i < old.length && j < next.length) {
    if (old[i] === next[j]) {
      push('same', old[i]);
      i += 1;
      j += 1;
    } else if (common[i + 1][j] >= common[i][j + 1]) {
      push('removed', old[i]);
      i += 1;
    } else {
      push('added', next[j]);
      j += 1;
    }
  }
  for (; i < old.length; i += 1) push('removed', old[i]);
  for (; j < next.length; j += 1) push('added', next[j]);
  return pieces;
}
