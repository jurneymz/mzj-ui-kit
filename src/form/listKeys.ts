import { useEffect, type KeyboardEvent } from 'react';
import { isComposing } from '../hooks/composing';

/** What a text box with a list under it (a combobox) gives to `handleListKeys`. */
export interface ListKeys {
  /** The list shows. */
  open: boolean;
  /** The highlighted row, -1 when none. */
  active: number;
  /** Down or Up was pressed. */
  move: (step: 1 | -1) => void;
  /** Enter on the highlighted row. */
  choose: () => void;
  /** Esc. */
  close: () => void;
}

/**
 * The keyboard of a text box with a list under it. Down and Up move through the rows (and open
 * the list). Enter takes the highlighted row; Esc closes the list.
 * With the list closed, or no row highlighted, Enter and Esc are left alone: the form around the
 * box submits, the dialog around it closes. Keys pressed while Japanese, Korean or Chinese text
 * is being composed are left to the input method.
 */
export function handleListKeys(event: KeyboardEvent<HTMLInputElement>, list: ListKeys) {
  // While text is being composed the arrows and Enter choose and confirm a conversion.
  if (isComposing(event)) return;

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    list.move(1);
    return;
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    list.move(-1);
    return;
  }
  if (!list.open) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    list.close();
    return;
  }
  if (event.key !== 'Enter') return;
  if (list.active < 0) return;
  event.preventDefault();
  list.choose();
}

/** The row a closed list opens on: the first for Down, the last for Up. */
export function openingRow(step: 1 | -1, last: number): number {
  if (step === 1) return 0;
  return last;
}

/** Keeps the highlighted row in view while the keyboard moves through a list that scrolls. */
export function useKeepInView(activeId: string | undefined) {
  useEffect(() => {
    if (!activeId) return;
    const row = document.getElementById(activeId);
    if (row) row.scrollIntoView({ block: 'nearest' });
  }, [activeId]);
}
