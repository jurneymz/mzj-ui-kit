import type { RunStatus } from './types';
import * as s from './ProgressBar.css';

/** Thin bar under the header. `value` is 0 to 1. */
export function ProgressBar({
  value,
  status,
  label = 'Pipeline progress',
}: {
  value: number;
  status: RunStatus;
  label?: string;
}) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return (
    <div
      className={s.track}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
    >
      <div className={s.fill[status]} style={{ transform: `scaleX(${clamped})` }} />
    </div>
  );
}
