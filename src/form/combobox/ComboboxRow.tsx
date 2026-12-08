import type { MouseEvent } from 'react';
import * as s from '@/form/listbox.css';
import type { ComboboxOption } from './useCombobox';

interface ComboboxRowProps {
  id: string;
  option: ComboboxOption;
  index: number;
  active: boolean;
  /** The pointer is over this row: make it the active one, so there is never a second highlight. */
  onPoint: (index: number) => void;
  onChoose: (option: ComboboxOption) => void;
  onMouseDown: (event: MouseEvent) => void;
}

/** One row of the list. Keyboard users reach it through the input (Down / Up / Enter), not by focus. */
export function ComboboxRow({
  id,
  option,
  index,
  active,
  onPoint,
  onChoose,
  onMouseDown,
}: ComboboxRowProps) {
  const handlePoint = () => onPoint(index);
  const handleChoose = () => onChoose(option);

  return (
    // The keyboard path is the input's Enter key (aria-activedescendant), so the row itself has no key handler.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <li
      id={id}
      className={s.option}
      role="option"
      aria-selected={active}
      onMouseDown={onMouseDown}
      onMouseMove={handlePoint}
      onClick={handleChoose}
    >
      {option.label}
    </li>
  );
}
