import type { AnimationEvent, ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './SidePanel.css';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import { usePresence } from '../theme/usePresence';

export interface SplitLayoutProps {
  /** The content: a document, a form, a conversation. */
  children: ReactNode;
  /** A `SidePanel` to show at the right. */
  panel?: ReactNode;
  /**
   * Whether the panel shows. Keep it wherever the app keeps its state (useState, a store, the URL)
   * and pass it here: the layout has no state of its own. Default: true.
   */
  open?: boolean;
  className?: string;
}

/**
 * Content at the left and a panel at the right that slides in, stays in view while the content
 * scrolls, and slides out when `open` turns false. On a narrow screen the panel is under the content.
 */
export function SplitLayout({ children, panel, open = true, className }: SplitLayoutProps) {
  const shows = open && Boolean(panel);
  const { present, closing, finish } = usePresence(shows);
  // The panel slides in when the app opens it, not when the page opens with it.
  const openedHere = useChangedSinceMount(shows);

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    // Only the panel itself: animations of what is inside it come up here too.
    const isPanel = (event.target as HTMLElement).parentElement === event.currentTarget;
    if (closing) {
      if (isPanel) finish();
    }
  };

  let layout = s.layout.single;
  if (present) layout = s.layout.split;

  return (
    <div
      className={cx(layout, openedHere && s.opened, closing && s.closing, className)}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={s.content}>{children}</div>
      {present && panel}
    </div>
  );
}
