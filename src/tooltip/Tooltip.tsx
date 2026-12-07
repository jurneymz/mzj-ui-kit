import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './Tooltip.css';
import { leave } from '../theme/motion.css';
import { usePresence } from '../theme/usePresence';

export interface TooltipProps {
  /** What is pointed at or pressed: a word, a count. */
  children: ReactNode;
  /**
   * What shows above it, in a sentence or two. Plain text: nothing inside it can be pressed.
   * A line break (`\n`) in a string starts a new line.
   */
  description: ReactNode;
  /**
   * `self` (default): the tip starts at the left edge of `children`.
   * `container`: the tip starts at the left edge of the nearest positioned box around it and is
   * never wider than that box. For a place where the tip must not reach outside (inside a card).
   */
  alignTo?: 'self' | 'container';
  className?: string;
  /** The look of what is pressed. Without it, it looks like the text around it. */
  triggerClassName?: string;
}

/**
 * Something small with more to say in a tooltip. `Term` and the "+2" of a card's tags are made of
 * it.
 * The tip shows on hover, on keyboard focus and on a tap, stays while the pointer is on it, and
 * goes away with Esc. Screen readers read it as the description of what is pressed.
 */
export function Tooltip({
  children,
  description,
  alignTo = 'self',
  className,
  triggerClassName,
}: TooltipProps) {
  const tipId = useId();
  const [open, setOpen] = useState(false);

  // The tip stays in the page while it fades out.
  const { present, closing, finish } = usePresence(open);
  const handleEnd = () => {
    if (closing) finish();
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'Escape') return;
    // Without a tip showing, Esc is for whatever is around (a dialog closes).
    if (!open) return;
    // With one, Esc hides the tip and stops there: a dialog around it stays open.
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
  };

  return (
    <span
      className={cx(s.root[alignTo], className)}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
    >
      <button
        type="button"
        className={cx(s.trigger, triggerClassName)}
        aria-describedby={tipId}
        onFocus={handleOpen}
        onBlur={handleClose}
        onKeyDown={handleKeyDown}
      >
        {children}
      </button>
      <span
        role="tooltip"
        id={tipId}
        className={cx(s.tip[alignTo], closing && leave.fade)}
        hidden={!present}
        onAnimationEnd={handleEnd}
      >
        {description}
      </span>
    </span>
  );
}
