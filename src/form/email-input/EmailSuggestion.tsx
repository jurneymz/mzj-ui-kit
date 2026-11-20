import { type MouseEvent } from 'react';
import * as s from './EmailInput.css';

interface SuggestionProps {
  id: string;
  email: string;
  /** How much of `email` the user has typed; shown lighter than the part being offered. */
  typedLength: number;
  active: boolean;
  /** The pointer is over this row: make it the active one, so there is never a second highlight. */
  onPoint: () => void;
  onChoose: () => void;
  onMouseDown: (event: MouseEvent) => void;
}

/** One row of the list. Keyboard users reach it through the input (Down / Up / Enter), not by focus. */
export function Suggestion({
  id,
  email,
  typedLength,
  active,
  onPoint,
  onChoose,
  onMouseDown,
}: SuggestionProps) {
  return (
    // The keyboard path is the input's Enter key (aria-activedescendant), so the row itself has no key handler.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <li
      id={id}
      className={s.option}
      role="option"
      aria-selected={active}
      onMouseDown={onMouseDown}
      onMouseMove={onPoint}
      onClick={onChoose}
    >
      <span>
        <span className={s.typed}>{email.slice(0, typedLength)}</span>
        {email.slice(typedLength)}
      </span>
    </li>
  );
}
