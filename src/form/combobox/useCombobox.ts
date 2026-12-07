import {
  useId,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { useControllableState } from '../../theme/useControllableState';
import { wrapAround } from '../../theme/roving';
import { handleListKeys, openingRow, useKeepInView } from '../listKeys';

export interface ComboboxOption {
  /** What is stored and sent. */
  value: string;
  /** What is shown and searched. */
  label: string;
}

export interface ComboboxOptions {
  options: readonly ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Also called when the input is left, after the hook has tidied up. */
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
}

const labelOf = (options: readonly ComboboxOption[], value: string) => {
  const chosen = options.find((option) => option.value === value);
  return chosen ? chosen.label : '';
};

/**
 * Everything behind `Combobox`: the chosen value, what is typed, which options match, whether the
 * list is open, which row is active, and the keyboard and pointer handling.
 *
 * Two things are kept apart: `chosen` is one of the option values (or ""), `typed` is the text in the
 * input. Leaving the input puts the label of `chosen` back, so the two never disagree on screen.
 */
export function useCombobox({
  options,
  value,
  defaultValue = '',
  onChange,
  onBlur,
}: ComboboxOptions) {
  const listId = useId();
  const [chosen, setChosen] = useControllableState(value, defaultValue, onChange);
  // `null` means "not typing": the input shows the label of the chosen option.
  const [typed, setTyped] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const text = typed ?? labelOf(options, chosen);
  const needle = (typed ?? '').trim().toLowerCase();
  const matches = options.filter((option) => option.label.toLowerCase().includes(needle));

  let activeId: string | undefined;
  if (open) {
    if (active >= 0) activeId = `${listId}-${active}`;
  }

  useKeepInView(activeId);

  const close = () => {
    setOpen(false);
    setActive(-1);
    setTyped(null);
  };

  const choose = (option: ComboboxOption) => {
    setChosen(option.value);
    close();
  };

  /** Down / Up: open the list if it is closed, otherwise move by one row and wrap at the ends. */
  const move = (step: 1 | -1) => {
    const last = matches.length - 1;
    if (!open) {
      setOpen(true);
      setActive(openingRow(step, last));
      return;
    }
    setActive((before) => wrapAround(before + step, last));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.currentTarget.value;
    setTyped(next);
    setOpen(true);
    setActive(-1);
    // Emptying the input clears the choice.
    if (next === '') setChosen('');
  };

  const handleOpen = () => setOpen(true);

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    // What was typed is the exact label of an option: take it. Anything else is dropped.
    const exact = options.find((option) => option.label.toLowerCase() === needle);
    if (typed !== null) {
      if (exact) setChosen(exact.value);
    }
    close();
    onBlur?.(event);
  };

  const chooseActive = () => choose(matches[active]);
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    handleListKeys(event, { open, active, move, choose: chooseActive, close });
  };

  return {
    /** Spread onto the input: the combobox role, its ARIA state, the text and the handlers. */
    inputProps: {
      role: 'combobox',
      'aria-autocomplete': 'list',
      'aria-expanded': open && matches.length > 0,
      'aria-controls': open && matches.length > 0 ? listId : undefined,
      'aria-activedescendant': activeId,
      autoComplete: 'off',
      value: text,
      onChange: handleChange,
      onKeyDown: handleKeyDown,
      onClick: handleOpen,
      onBlur: handleBlur,
    } as const,
    open,
    listId,
    matches,
    /** The chosen option value, "" when none. */
    chosen,
    /** Index of the highlighted row, -1 when none. */
    active,
    /** Make a row the active one (the pointer is over it). */
    point: setActive,
    choose,
    /** For `onMouseDown` on a row: keeps focus in the input so the list does not close before the click lands. */
    keepFocus: (event: MouseEvent) => event.preventDefault(),
  };
}
