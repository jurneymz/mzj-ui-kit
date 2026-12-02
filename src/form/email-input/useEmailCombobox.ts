import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { suggestEmails, typeInto } from './emailSuggestions';
import type { InputProps } from '../input/Input';
import { useControllableState } from '../../theme/useControllableState';

export interface EmailComboboxOptions extends Pick<
  InputProps,
  'value' | 'defaultValue' | 'onChange' | 'onKeyDown' | 'onFocus' | 'onBlur'
> {
  domains: readonly string[];
  maxSuggestions?: number;
}

/**
 * Everything behind the suggestion list of `EmailInput`: what is typed, which suggestions match,
 * whether the list is open, which row is active, and the keyboard and pointer handling.
 * Returns the props for the input in one object, so the component only has to spread them.
 */
export function useEmailCombobox({
  domains,
  maxSuggestions,
  value,
  defaultValue,
  onChange,
  onKeyDown,
  onFocus,
  onBlur,
}: EmailComboboxOptions) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  // What is typed: owned by the parent when `value` is passed, kept here otherwise.
  const [current, setCurrent] = useControllableState(
    value === undefined ? undefined : String(value),
    String(defaultValue ?? ''),
  );
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(-1);

  const suggestions = suggestEmails(current, domains, maxSuggestions);
  const open = focused && !dismissed && suggestions.length > 0;

  // Ids that tie the input to the open list, for screen readers. Undefined while the list is closed.
  let controlsId: string | undefined;
  let activeId: string | undefined;
  if (open) controlsId = listId;
  if (open) {
    if (active >= 0) activeId = `${listId}-${active}`;
  }

  // Keep the active row in view while moving through a scrolling list.
  useEffect(() => {
    if (!activeId) return;
    const row = document.getElementById(activeId);
    if (row) row.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  const close = () => {
    setDismissed(true);
    setActive(-1);
  };

  const choose = (email: string) => {
    if (inputRef.current) typeInto(inputRef.current, email);
    close();
  };

  /** Down / Up: open the list if it is closed, otherwise move by one row and wrap at the ends. */
  const move = (step: 1 | -1) => {
    const last = suggestions.length - 1;
    if (!open) {
      setDismissed(false);
      setActive(step === 1 ? 0 : last);
      return;
    }
    setActive((prev) => {
      const next = prev + step;
      if (next > last) return 0;
      if (next < 0) return last;
      return next;
    });
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCurrent(event.currentTarget.value);
    setDismissed(false); // typing brings the list back after Esc
    setActive(-1);
    onChange?.(event);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    setActive(-1);
    onBlur?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (suggestions.length === 0) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        move(1);
        return;
      case 'ArrowUp':
        event.preventDefault();
        move(-1);
        return;
      case 'Enter':
        if (!open) return;
        if (active < 0) return; // nothing highlighted: let the form submit
        event.preventDefault();
        choose(suggestions[active]);
        return;
      case 'Escape':
        if (!open) return; // let the dialog around it close
        event.preventDefault();
        close();
        return;
    }
  };

  return {
    /** Attach to the input, so a chosen suggestion can be typed into it. */
    inputRef,
    /** Spread onto the input: the combobox role, its ARIA state, the value and the four handlers. */
    inputProps: {
      role: 'combobox',
      'aria-autocomplete': 'list',
      'aria-expanded': open,
      'aria-controls': controlsId,
      'aria-activedescendant': activeId,
      value,
      defaultValue,
      onChange: handleChange,
      onKeyDown: handleKeyDown,
      onFocus: handleFocus,
      onBlur: handleBlur,
    } satisfies InputProps,
    open,
    listId,
    suggestions,
    /** Index of the highlighted row, -1 when none. */
    active,
    /** How many characters of each suggestion the user has already typed. */
    typedLength: current.length,
    /** Make a row the active one (the pointer is over it). */
    point: setActive,
    choose,
    /** For `onMouseDown` on a row: keeps focus in the input so the list does not close before the click lands. */
    keepFocus: (event: MouseEvent) => event.preventDefault(),
  };
}
