import { useState, type ReactNode } from 'react';
import { ArrowRightAltIcon } from '../icons';
import type { LogEntry, LogKind } from './types';
import * as s from './LogView.css';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';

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
  // The lines that are there when the log opens are simply there. A line added afterwards slides
  // in rather than fades, so its text is at full contrast from the first frame.
  const [there] = useState(entries.length);
  return (
    <div className={s.root} role="log" aria-label={label ?? pipeline.output}>
      {entries.length === 0 && (
        <div className={s.line.command}>
          <span className={s.prefix}>$</span>
          <span className={s.cursor} aria-hidden="true" />
        </div>
      )}
      {entries.map((entry, index) => (
        <div
          // Lines are only ever added at the end, and two can say the same: the position is the key.
          key={index}
          className={cx(s.line[entry.kind], index >= there && enter.settle)}
        >
          <span className={s.prefix} aria-hidden="true">
            {PREFIX[entry.kind]}
          </span>
          <span>{entry.text}</span>
        </div>
      ))}
    </div>
  );
}
