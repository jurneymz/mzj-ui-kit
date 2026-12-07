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
 * How much the ends of two lists have in common: `table[oldAt][nextAt]` is the number of units that
 * `old` from `oldAt` on and `next` from `nextAt` on share, in order. Filled from the ends backwards.
 */
function commonEnds(old: string[], next: string[]): number[][] {
  const table = Array.from({ length: old.length + 1 }, () =>
    new Array<number>(next.length + 1).fill(0),
  );
  for (let oldAt = old.length - 1; oldAt >= 0; oldAt -= 1) {
    for (let nextAt = next.length - 1; nextAt >= 0; nextAt -= 1) {
      table[oldAt][nextAt] = Math.max(table[oldAt + 1][nextAt], table[oldAt][nextAt + 1]);
      if (old[oldAt] === next[nextAt]) table[oldAt][nextAt] = table[oldAt + 1][nextAt + 1] + 1;
    }
  }
  return table;
}

/** Adds text to the runs: to the last run when it is of the same kind, so neighbours read as one. */
function addRun(pieces: DiffPiece[], kind: DiffPiece['kind'], text: string) {
  const last = pieces[pieces.length - 1];
  const continues = last !== undefined && last.kind === kind;
  if (continues) {
    last.text += text;
    return;
  }
  pieces.push({ kind, text });
}

/**
 * What changed between two short texts, as runs to show one after another.
 * It keeps the longest sequence of units the two have in common and marks the rest as removed or added.
 * Meant for a sentence or a paragraph: the work grows with the product of the two lengths.
 */
export function diffText(before: string, after: string, lang: string): DiffPiece[] {
  const old = unitsOf(before, lang);
  const next = unitsOf(after, lang);
  const common = commonEnds(old, next);
  const pieces: DiffPiece[] = [];

  // Walk both texts from the start. `oldAt` and `nextAt` are how far each has been read.
  let oldAt = 0;
  let nextAt = 0;
  while (oldAt < old.length && nextAt < next.length) {
    if (old[oldAt] === next[nextAt]) {
      addRun(pieces, 'same', old[oldAt]);
      oldAt += 1;
      nextAt += 1;
      continue;
    }
    // They differ here. Dropping the old unit is right when that loses nothing in common.
    const dropsOld = common[oldAt + 1][nextAt] >= common[oldAt][nextAt + 1];
    if (dropsOld) {
      addRun(pieces, 'removed', old[oldAt]);
      oldAt += 1;
      continue;
    }
    addRun(pieces, 'added', next[nextAt]);
    nextAt += 1;
  }
  // One text has ended: what is left of the other was removed, or added.
  for (const unit of old.slice(oldAt)) addRun(pieces, 'removed', unit);
  for (const unit of next.slice(nextAt)) addRun(pieces, 'added', unit);
  return pieces;
}
