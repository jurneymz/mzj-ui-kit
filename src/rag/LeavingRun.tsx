import { useState } from 'react';
import * as s from './TextDiff.css';

export interface LeavingRunProps {
  /** Which side of the change it was: it keeps that mark while it leaves. */
  kind: 'removed' | 'added';
  text: string;
}

/**
 * A run on its way out of a settled `TextDiff`: it shrinks away, then it is out of the page
 * (not shown, not read, not copied). It is not read out while it leaves either.
 */
export function LeavingRun({ kind, text }: LeavingRunProps) {
  const [left, setLeft] = useState(false);
  const handleEnd = () => setLeft(true);

  let className = s.going[kind];
  if (left) className = s.gone;

  return (
    <span className={className} aria-hidden="true" onAnimationEnd={handleEnd}>
      {text}
    </span>
  );
}
