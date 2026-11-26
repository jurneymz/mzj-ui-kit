import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './Skeleton.css';

export interface SkeletonProps {
  /** How many lines of text to stand in for. Default: 3. The last one is shorter. */
  lines?: number;
  /** What is loading, for screen readers. Default: "Loading". */
  label?: string;
  className?: string;
}

/**
 * Grey lines where text is about to appear, so the page does not jump when it arrives.
 * Use it when you know roughly what is coming (an answer, a list of results); use `Spinner` when
 * you do not.
 */
export function Skeleton({ lines = 3, label, className }: SkeletonProps) {
  const { spinner } = useMessages();
  const rows = Array.from({ length: lines }, (_, index) => index);

  return (
    <div role="status" className={cx(s.root, className)}>
      <VisuallyHidden>{label ?? spinner.label}</VisuallyHidden>
      {rows.map((row) => (
        <span key={row} className={s.line} />
      ))}
    </div>
  );
}
