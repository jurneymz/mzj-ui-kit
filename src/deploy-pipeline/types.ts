import type { ReactNode } from 'react';

export type RunStatus = 'idle' | 'running' | 'done';
export type StageStatus = 'pending' | 'active' | 'done';
/** What a screen reader says for each status. Pass your own to translate. */
export const defaultStatusLabels: Record<StageStatus, string> = {
  pending: 'Not started',
  active: 'In progress',
  done: 'Completed',
};

export type LogKind = 'command' | 'step' | 'success';

export interface LogEntry {
  kind: LogKind;
  text: string;
}

export interface Stage {
  id: string;
  label: string;
  /** Seconds this stage takes. */
  duration: number;
  icon: ReactNode;
  /** Printed one by one, spread evenly over the stage. */
  log: LogEntry[];
}

export interface StageState {
  stage: Stage;
  status: StageStatus;
  /** Seconds spent in this stage so far (equals duration once done). */
  elapsed: number;
}
