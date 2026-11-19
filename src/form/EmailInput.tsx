import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { cx } from '../theme/cx';
import { mergeRefs } from '../theme/refs';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './EmailInput.css';
import { Input, type InputProps } from './Input';

export interface EmailInputProps extends Omit<InputProps, 'type' | 'list' | 'role'> {
  /**
   * Domains to offer once the user has typed "@", most likely first.
   * Example: ['example.co.jp', 'gmail.com']. Put your own organisation's domain at the front.
   */
  domains: readonly string[];
  /** Cap on the number of suggestions. By default every match is listed; the list shows five rows and scrolls. */
  maxSuggestions?: number;
  /** Accessible name of the suggestion list. */
  listLabel?: string;
  /** Read out when the number of suggestions changes. */
  countMessage?: (count: number) => string;
  /** Class for the wrapper that positions the list. `className` goes to the input itself. */
  wrapperClassName?: string;
}

/** "hana@g" with ['gmail.com', 'example.com'] gives ['hana@gmail.com']. Nothing before the "@". */
export function suggestEmails(value: string, domains: readonly string[], max = Infinity): string[] {
  const at = value.indexOf('@');
  if (at < 1) return []; // nothing before the "@" yet
  const local = value.slice(0, at);
  const typed = value.slice(at + 1).toLowerCase();

  const unique = [...new Set(domains)]; // a domain listed twice is offered once
  const matching = unique.filter((domain) => {
    const lower = domain.toLowerCase();
    if (lower === typed) return false; // already typed in full
    return lower.startsWith(typed);
  });
  return matching.slice(0, max).map((domain) => `${local}@${domain}`);
}

// Changes the value the way typing does, so `onChange` fires for controlled and uncontrolled use alike.
function typeInto(input: HTMLInputElement, value: string) {
  const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  if (!descriptor || !descriptor.set) return;
  descriptor.set.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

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
function Suggestion({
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

/**
 * Email input that completes the domain after "@" from a list under the field.
 * Keyboard: Down/Up to move, Enter to choose, Esc to close. Any other address can still be typed.
 */
export const EmailInput = forwardRef<HTMLInputElement, EmailInputProps>(function EmailInput(
  {
    domains,
    maxSuggestions,
    listLabel = 'Suggested addresses',
    countMessage = (count) => (count === 1 ? '1 suggestion' : `${count} suggestions`),
    wrapperClassName,
    value,
    defaultValue,
    onChange,
    onKeyDown,
    onFocus,
    onBlur,
    ...rest
  },
  ref,
) {
  const listId = useId();
  const input = useRef<HTMLInputElement | null>(null);
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(-1);

  // Controlled when `value` is passed, otherwise the component tracks what was typed.
  const current = String(value ?? inner);
  const suggestions = suggestEmails(current, domains, maxSuggestions);
  const open = focused && !dismissed && suggestions.length > 0;
  const typedLength = current.length;

  // Ids that tie the input to the open list, for screen readers. Undefined while the list is closed.
  let controlsId: string | undefined;
  let activeId: string | undefined;
  if (open) controlsId = listId;
  if (open && active >= 0) activeId = `${listId}-${active}`;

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
    if (input.current) typeInto(input.current, email);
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
    setInner(event.currentTarget.value);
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

  // Keeps focus in the input, so the list does not close before the click on a row lands.
  const keepFocus = (event: MouseEvent) => event.preventDefault();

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
        if (!open || active < 0) return; // nothing highlighted: let the form submit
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

  return (
    <div className={cx(s.wrap, wrapperClassName)}>
      <Input
        ref={mergeRefs(input, ref)}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        spellCheck={false}
        {...rest}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={controlsId}
        aria-activedescendant={activeId}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      {open && (
        <ul id={listId} className={s.list} role="listbox" aria-label={listLabel}>
          {suggestions.map((email, index) => (
            <Suggestion
              key={email}
              id={`${listId}-${index}`}
              email={email}
              typedLength={typedLength}
              active={index === active}
              onPoint={() => setActive(index)}
              onChoose={() => choose(email)}
              onMouseDown={keepFocus}
            />
          ))}
        </ul>
      )}
      <VisuallyHidden role="status">{open && countMessage(suggestions.length)}</VisuallyHidden>
    </div>
  );
});
