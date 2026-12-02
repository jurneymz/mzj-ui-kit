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

  // At the end of the row: how long the stage took, or dots while there is no time to show.
  let dots = '·';
  if (status === 'active') dots = '···';
  let meta = (
    <span className={`${s.rowMeta} ${s.rowMetaFaint}`} aria-hidden="true">
      {dots}
    </span>
  );
  // A finished stage shows how long it took, when that is known.
  if (status === 'done') {
    if (duration) {
      meta = (
        <time className={s.rowMeta} dateTime={isoDuration(duration)}>
          {duration}
        </time>
      );
    }
  }

  return (
    <li className={s.row[status]}>
      <StatusIcon status={status} />
      <span className={s.rowLabel}>
        {label}
        <VisuallyHidden>, {statusLabel}</VisuallyHidden>
      </span>
      {meta}
    </li>
  );
}
