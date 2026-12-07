import { cx } from '../theme/cx';
import * as s from './Review.css';
import type { FindingSeverity } from './severity';

export interface FindingNumberProps {
  index: number;
  severity: FindingSeverity;
  className?: string;
}

/** The number of a finding in a circle, in the colour of its severity. Decoration: the words around it say the rest. */
export function FindingNumber({ index, severity, className }: FindingNumberProps) {
  return (
    <span className={cx(s.number[severity], className)} aria-hidden="true">
      {index}
    </span>
  );
}
