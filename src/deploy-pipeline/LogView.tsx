import type { ReactNode } from 'react';
import { ArrowRightAltIcon } from '../icons';
import type { LogEntry, LogKind } from './types';
import * as s from './LogView.css';

const PREFIX: Record<LogKind, ReactNode> = {
  command: '$',
  step: <ArrowRightAltIcon size={16} />,
  success: '✓',
};

/** Terminal-style output. With no entries it shows a prompt and a cursor. */
export function LogView({
  entries,
  label = 'Pipeline output',
}: {
  entries: LogEntry[];
  label?: string;
}) {
  return (
    <div className={s.log} role="log" aria-label={label}>
      {entries.length === 0 ? (
        <div className={s.line.command}>
          <span className={s.prefix}>$</span>
          <span className={s.cursor} aria-hidden="true" />
        </div>
      ) : (
        entries.map((entry) => (
          <div key={`${entry.kind}:${entry.text}`} className={s.line[entry.kind]}>
            <span className={s.prefix} aria-hidden="true">
              {PREFIX[entry.kind]}
            </span>
            <span>{entry.text}</span>
          </div>
        ))
      )}
    </div>
  );
}
