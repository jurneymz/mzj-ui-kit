import type { RunStatus } from './types';
import * as s from './StatusIndicator.css';

export interface StatusIndicatorProps {
  status: RunStatus;
  label: string;
}

/** Status text with a coloured dot, announced to screen readers when it changes. */
export function StatusIndicator({ status, label }: StatusIndicatorProps) {
  return (
    <span className={s.root[status]} role="status">
      {label}
      <span className={s.dot[status]} aria-hidden="true" />
    </span>
  );
}
