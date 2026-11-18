import type { RunStatus } from './types';
import * as s from './StatusIndicator.css';

/** Status text with a coloured dot, announced to screen readers when it changes. */
export function StatusIndicator({ status, label }: { status: RunStatus; label: string }) {
  return (
    <span className={s.indicator[status]} role="status">
      {label}
      <span className={s.dot[status]} aria-hidden="true" />
    </span>
  );
}
