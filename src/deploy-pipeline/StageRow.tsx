import { VisuallyHidden } from '../theme/VisuallyHidden';
import { isoDuration } from './format';
import { StatusIcon } from './StatusIcon';
import type { StageStatus } from './types';
import * as s from './StageList.css';
import { useMessages } from '../locale/LocaleContext';

export interface StageRowProps {
  label: string;
  status: StageStatus;
  /** Shown on the right once the stage is done, for example "2.0s". */
  duration?: string;
  /** Read out after the label, because the status is otherwise shown by colour and icon only. */
  statusLabel?: string;
}

/** One line of the stage list. */
export function StageRow({ label, status, duration, statusLabel: statusLabelProp }: StageRowProps) {
  const { pipeline } = useMessages();
  const statusLabel = statusLabelProp ?? pipeline.status[status];

  return (
    <li className={s.row[status]}>
      <StatusIcon status={status} />
      <span className={s.rowLabel}>
        {label}
        <VisuallyHidden>, {statusLabel}</VisuallyHidden>
      </span>
      {status === 'done' && duration ? (
        <time className={s.rowMeta} dateTime={isoDuration(duration)}>
          {duration}
        </time>
      ) : (
        <span className={`${s.rowMeta} ${s.rowMetaFaint}`} aria-hidden="true">
          {status === 'active' ? '···' : '·'}
        </span>
      )}
    </li>
  );
}
