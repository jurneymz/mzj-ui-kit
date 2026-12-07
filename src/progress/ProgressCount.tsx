import { useId, type ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as meter from '../usage/UsageMeter.css';
import * as s from './ProgressCount.css';

export interface ProgressCountProps {
  /** What is counted: "Handled", "Steps done". */
  label: ReactNode;
  /** How many are done. */
  value: number;
  /** How many there are. */
  max: number;
  className?: string;
}

/**
 * How far a piece of work has come, as a count and a bar: "Handled 2 / 6". For work the person
 * does one thing at a time. For how much of a limit is used, there is `UsageMeter`; for waiting
 * with nothing to count, `Spinner`.
 */
export function ProgressCount({ label, value, max, className }: ProgressCountProps) {
  const labelId = useId();
  let share = 0;
  if (max > 0) share = Math.min(value / max, 1);

  return (
    <div className={cx(s.root, className)}>
      <span className={s.words}>
        <span id={labelId}>{label}</span> {value} / {max}
      </span>
      <div
        className={cx(meter.track, s.bar)}
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
      >
        {/* A value worked out while running: the one place a style is set on the element. */}
        <div className={meter.fill.within} style={{ transform: `scaleX(${share})` }} />
      </div>
    </div>
  );
}
