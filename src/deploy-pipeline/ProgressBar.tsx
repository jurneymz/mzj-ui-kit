import type { RunStatus } from './types';
import * as s from './ProgressBar.css';
import { useMessages } from '../locale/LocaleContext';

export interface ProgressBarProps {
  value: number;
  status: RunStatus;
  label?: string;
}

/** Thin bar under the header. `value` is 0 to 1. */
export function ProgressBar({ value, status, label }: ProgressBarProps) {
  const { pipeline } = useMessages();
  const clamped = Math.min(Math.max(value, 0), 1);
  return (
    <div
      className={s.root}
      role="progressbar"
      aria-label={label ?? pipeline.progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
    >
      <div className={s.fill[status]} style={{ transform: `scaleX(${clamped})` }} />
    </div>
  );
}
