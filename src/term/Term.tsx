import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './Term.css';

export interface TermProps {
  /** The word or abbreviation in the text. */
  children: ReactNode;
  /**
   * What it means, in a sentence or two. Plain text: nothing inside it can be pressed.
   * A line break (`\n`) in a string starts a new line.
   */
  description: ReactNode;
  className?: string;
}

/**
 * A word in running text with its meaning in a tooltip.
 * The meaning shows on hover, on keyboard focus and on a tap, stays while the pointer is on it, and
 * goes away with Esc. Screen readers read it as the description of the word.
 */
export function Term({ children, description, className }: TermProps) {
  const tipId = useId();
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Escape') setOpen(false);
  };

  return (
    <span className={cx(s.root, className)} onMouseEnter={handleOpen} onMouseLeave={handleClose}>
      <button
        type="button"
        className={s.word}
        aria-describedby={tipId}
        onFocus={handleOpen}
        onBlur={handleClose}
        onKeyDown={handleKeyDown}
      >
        {children}
      </button>
      <span role="tooltip" id={tipId} className={s.tip} hidden={!open}>
        {description}
      </span>
    </span>
  );
}
