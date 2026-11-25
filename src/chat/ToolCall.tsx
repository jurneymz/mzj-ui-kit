import type { ReactNode } from 'react';
import { ArrowDownIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { Spinner } from '../spinner/Spinner';
import { cx } from '../theme/cx';
import { ToneIcon } from '../tone/ToneIcon';
import * as s from './ToolCall.css';

export type ToolCallStatus = 'running' | 'done' | 'failed';

export interface ToolCallProps {
  /**
   * What the assistant is doing, in the words of the person reading: "Searching the application
   * guide". Not the name of the function.
   */
  name: ReactNode;
  status: ToolCallStatus;
  /**
   * What went in and what came out, for people who want to check. With it, the row opens and closes;
   * without it, the row is a plain line.
   */
  children?: ReactNode;
  /** Start opened. */
  defaultOpen?: boolean;
  className?: string;
}

/**
 * One step an assistant took with a tool (a search, a calculation, a call to another system), shown
 * inside its answer so the person can see where the answer comes from.
 * The state is an icon and, for screen readers, a word: "Running", "Done", "Failed".
 */
export function ToolCall({
  name,
  status,
  children,
  defaultOpen = false,
  className,
}: ToolCallProps) {
  const { chat } = useMessages();

  let state = <Spinner size="sm" label={chat.toolRunning} />;
  if (status === 'done') state = <ToneIcon tone="success" size={16} label={chat.toolDone} />;
  if (status === 'failed') state = <ToneIcon tone="error" size={16} label={chat.toolFailed} />;

  // Nothing to open: a line, not a control.
  if (!children) {
    return (
      <div className={cx(s.root, s.line, className)}>
        {state}
        <span className={s.name}>{name}</span>
      </div>
    );
  }

  return (
    <details className={cx(s.root, className)} open={defaultOpen}>
      <summary className={s.summary}>
        {state}
        <span className={s.name}>{name}</span>
        <ArrowDownIcon size={16} className={s.arrow} />
      </summary>
      <div className={s.details}>{children}</div>
    </details>
  );
}
