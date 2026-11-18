import type { ReactNode } from 'react';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import { seconds } from './format';
import type { RunStatus } from './types';
import * as s from './PipelineFooter.css';

export interface PipelineFooterProps {
  status: RunStatus;
  elapsed: number;
  total: number;
  /** Usually a <Button>. */
  action?: ReactNode;
  /** `elapsed` is read out before the running timer, which is otherwise two bare numbers. */
  labels?: { idle: string; done: string; elapsed?: string };
}

/** Elapsed time on the left, action on the right. */
export function PipelineFooter({
  status,
  elapsed,
  total,
  action,
  labels = { idle: 'Idle', done: 'Deployed' },
}: PipelineFooterProps) {
  return (
    <footer className={s.footer}>
      <span className={s.summary[status]}>
        {status === 'idle' && labels.idle}
        {status === 'running' && (
          <>
            <VisuallyHidden>{labels.elapsed ?? 'Elapsed'} </VisuallyHidden>
            {seconds(elapsed)} <span className={s.faint}>/</span> {seconds(total)}
          </>
        )}
        {status === 'done' && `${labels.done} · ${seconds(total)}`}
      </span>
      {action}
    </footer>
  );
}
