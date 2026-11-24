import { CompleteFillIcon } from '../icons';
import type { StageStatus } from './types';
import * as s from './StatusIcon.css';

/** 16px status mark: empty ring, spinner, or the filled DADS "complete" icon. */
export function StatusIcon({ status }: { status: StageStatus }) {
  return (
    <span className={s.root[status]} aria-hidden="true">
      {status === 'done' && <CompleteFillIcon size={16} />}
    </span>
  );
}
