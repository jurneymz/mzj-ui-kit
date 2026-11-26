import type { ReactNode } from 'react';
import { ArrowRightAltIcon } from '../icons';
import type { LogEntry, LogKind } from './types';
import * as s from './LogView.css';
import { useMessages } from '../locale/LocaleContext';

const PREFIX: Record<LogKind, ReactNode> = {
  command: '$',
  step: <ArrowRightAltIcon size={16} />,
  success: '✓',
};

export interface LogViewProps {
  entries: LogEntry[];
  label?: string;
}

/** Terminal-style output. With no entries it shows a prompt and a cursor. */
export function LogView({ entries, label }: LogViewProps) {
  const { pipeline } = useMessages();
  return (
    <div className={s.root} role="log" aria-label={label ?? pipeline.output}>
      {entries.length === 0 && (
        <div className={s.line.command}>
          <span className={s.prefix}>$</span>
          <span className={s.cursor} aria-hidden="true" />
        </div>
      )}
      {entries.map((entry) => (
        <div key={`${entry.kind}:${entry.text}`} className={s.line[entry.kind]}>
          <span className={s.prefix} aria-hidden="true">
            {PREFIX[entry.kind]}
          </span>
          <span>{entry.text}</span>
        </div>
      ))}
    </div>
  );
}
