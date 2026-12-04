import { useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { ArrowDownIcon } from '../icons';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import * as s from './Disclosure.css';

export interface DisclosureProps extends Omit<ComponentPropsWithoutRef<'details'>, 'children'> {
  /** The line that is always shown. Say what is inside: "How the answer was worked out". */
  summary: ReactNode;
  /** What opens under it. */
  children: ReactNode;
}

/**
 * The DADS disclosure: a line that opens to show more, built on the browser's own <details>, so it
 * works with the keyboard and with "find in page". Pass `open` to start opened.
 * Use it for what most people can skip: the steps an assistant took, its reasoning, small print.
 */
export function Disclosure({ summary, children, className, ...rest }: DisclosureProps) {
  // What opens under the line appears when the person opens it, not when the page opens on a
  // disclosure that starts opened.
  const [pressed, setPressed] = useState(false);
  const handlePress = () => setPressed(true);

  return (
    <details className={cx(s.root, className)} {...rest}>
      <summary className={s.summary} onClick={handlePress}>
        <ArrowDownIcon size={16} className={s.arrow} />
        <span>{summary}</span>
      </summary>
      <div className={cx(s.content, pressed && enter.fade)}>{children}</div>
    </details>
  );
}
