import type { ReactNode } from 'react';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import { isoDuration } from './format';
import { CompleteFillIcon } from '../icons';
import type { StageStatus } from './types';
import * as s from './Stepper.css';
import { useMessages } from '../locale/LocaleContext';

export interface StepProps {
  label: string;
  icon: ReactNode;
  status: StageStatus;
  /** Text under the label, for example "1.0s". Shows a placeholder when omitted. */
  time?: string;
  /** Draws the line leading into this step, in the given state. Omit it on the first step. */
  connector?: StageStatus;
  /** Read out after the label, because the status is otherwise shown by colour and icon only. */
  statusLabel?: string;
}

/** One stage of the stepper: a list item with an icon tile, label, status and timer. */
export function Step({
  label,
  icon,
  status,
  time,
  connector,
  statusLabel: statusLabelProp,
}: StepProps) {
  const { pipeline } = useMessages();
  const statusLabel = statusLabelProp ?? pipeline.status[status];

  // Under the label: the time so far, or a placeholder until the stage has started.
  let elapsed = (
    <span className={s.time[status]} aria-hidden="true">
      --s
    </span>
  );
  if (time) {
    elapsed = (
      <time className={s.time[status]} dateTime={isoDuration(time)}>
        {time}
      </time>
    );
  }

  return (
    <li className={s.item} aria-current={status === 'active' ? 'step' : undefined}>
      {connector && (
        <span className={s.connector[connector]} aria-hidden="true">
          {connector === 'active' && <span className={s.connectorDot} />}
        </span>
      )}
      <div className={s.step}>
        <span className={s.tile[status]} aria-hidden="true">
          {icon}
          {status === 'active' && (
            <svg className={s.arc} viewBox="0 0 38 38">
              <rect
                className={s.arcPath}
                x="0.75"
                y="0.75"
                width="36.5"
                height="36.5"
                rx="10"
                pathLength="100"
              />
            </svg>
          )}
          {status === 'done' && (
            <span className={s.badge}>
              <CompleteFillIcon size={16} />
            </span>
          )}
        </span>
        <span className={s.label[status]}>{label}</span>
        <VisuallyHidden>, {statusLabel}</VisuallyHidden>
        {elapsed}
      </div>
    </li>
  );
}
