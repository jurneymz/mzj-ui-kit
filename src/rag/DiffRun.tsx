import { useMessages } from '../locale/LocaleContext';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import type { DiffPiece } from './diffText';
import * as s from './TextDiff.css';

export interface DiffRunProps {
  piece: DiffPiece;
}

/**
 * One run of a `TextDiff`. Removed text is struck through, added text is underlined and bold;
 * screen readers hear "Removed" or "Added" before it.
 */
export function DiffRun({ piece }: DiffRunProps) {
  const { rag } = useMessages();

  if (piece.kind === 'removed') {
    return (
      <del className={s.removed}>
        <VisuallyHidden>{rag.removed}: </VisuallyHidden>
        {piece.text}
      </del>
    );
  }
  if (piece.kind === 'added') {
    return (
      <ins className={s.added}>
        <VisuallyHidden>{rag.added}: </VisuallyHidden>
        {piece.text}
      </ins>
    );
  }
  return piece.text;
}
