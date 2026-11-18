import { CheckIcon } from './icons';
import type { StageStatus } from './types';
import * as s from './StatusIcon.css';

/** 16px status mark: empty ring, spinner, or green check. */
export function StatusIcon({ status }: { status: StageStatus }) {
  return (
    <span className={s.icon[status]} aria-hidden="true">
      {status === 'done' && <CheckIcon width={10} height={10} />}
    </span>
  );
}
