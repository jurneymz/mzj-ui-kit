import { useMessages } from '../locale/LocaleContext';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import type { DiffPiece } from './diffText';
import { LeavingRun } from './LeavingRun';
import * as s from './TextDiff.css';

/** Which text a decided change settles into: the new one, or the one that was there. */
export type DiffSettle = 'after' | 'before';

export interface DiffRunProps {
  piece: DiffPiece;
  /** The change has been decided. Left out: it is still shown as a change. */
  settle?: DiffSettle;
  /** Show the settling as a movement. */
  moving?: boolean;
}

/** The kind of run that stays in the text for each way of settling. */
const WINS = { after: 'added', before: 'removed' } as const;

/**
 * One run of a `TextDiff`. Removed text is struck through, added text is underlined and bold;
 * screen readers hear "Removed" or "Added" before it.
 * Once the change is decided, the run that lost leaves the sentence and the one that won is
 * plain text.
 */
export function DiffRun({ piece, settle, moving = false }: DiffRunProps) {
  const { rag } = useMessages();

  if (piece.kind === 'same') return piece.text;

  if (settle !== undefined) {
    const won = piece.kind === WINS[settle];
    const leaves = !won && moving;
    // On its way out: a part of its own, so each leaving starts afresh.
    if (leaves) return <LeavingRun kind={piece.kind} text={piece.text} />;

    let className = s.gone;
    if (won) className = s.kept[piece.kind];
    const wonMoving = won && moving;
    if (wonMoving) className = s.keeping[piece.kind];

    // A span, not <del> or <ins>: it is no longer a change. What left is not read out.
    return (
      <span className={className} aria-hidden={!won}>
        {piece.text}
      </span>
    );
  }

  if (piece.kind === 'removed') {
    return (
      <del className={s.removed}>
        <VisuallyHidden>{rag.removed}: </VisuallyHidden>
        {piece.text}
      </del>
    );
  }
  return (
    <ins className={s.added}>
      <VisuallyHidden>{rag.added}: </VisuallyHidden>
      {piece.text}
    </ins>
  );
}
