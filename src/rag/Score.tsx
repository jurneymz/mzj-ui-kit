import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Score.css';

export interface ScoreProps {
  /** From 0 to 1, as a retriever reports it. Shown as a whole percentage. */
  value: number;
  /** What is measured. Default: "Similarity". */
  label?: string;
  className?: string;
}

/**
 * How well something matches, as words and a number: "Similarity 92%".
 * Plain text on purpose: a figure in a list of references, not a gauge.
 */
export function Score({ value, label, className }: ScoreProps) {
  const { rag } = useMessages();
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);

  return (
    <span className={cx(s.root, className)}>
      {label ?? rag.similarity} <span className={s.number}>{percent}%</span>
    </span>
  );
}
