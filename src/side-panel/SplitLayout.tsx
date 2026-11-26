import type { ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './SidePanel.css';

export interface SplitLayoutProps {
  /** The content: a document, a form, a conversation. */
  children: ReactNode;
  /** A `SidePanel` to show at the right. With nothing here, the content takes the whole width. */
  panel?: ReactNode;
  className?: string;
}

/**
 * Content at the left and, when there is one, a panel at the right that stays in view while the
 * content scrolls. On a narrow screen the panel moves under the content.
 */
export function SplitLayout({ children, panel, className }: SplitLayoutProps) {
  let layout = s.layout.single;
  if (panel) layout = s.layout.split;

  return (
    <div className={cx(layout, className)}>
      <div className={s.content}>{children}</div>
      {panel}
    </div>
  );
}
