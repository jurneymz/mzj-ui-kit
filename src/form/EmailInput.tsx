import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../theme/cx';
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
  if (at < 1) return [];
  const local = value.slice(0, at);
  const typed = value.slice(at + 1).toLowerCase();
  return [...new Set(domains)] // a domain listed twice is offered once
    .filter((domain) => domain.toLowerCase().startsWith(typed) && domain.toLowerCase() !== typed)
    .slice(0, max)
    .map((domain) => `${local}@${domain}`);
}

// Changes the value the way typing does, so `onChange` fires for controlled and uncontrolled use alike.
function typeInto(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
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
  const list = useRef<HTMLUListElement>(null);
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(-1);

  const current = value !== undefined ? String(value) : inner;
  const suggestions = suggestEmails(current, domains, maxSuggestions);
  const open = focused && !dismissed && suggestions.length > 0;
  const typedLength = current.length;

  useEffect(() => {
    if (open && active >= 0) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const choose = (email: string) => {
    if (input.current) typeInto(input.current, email);
    setDismissed(true);
    setActive(-1);
  };

  const keyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!suggestions.length) return;
      event.preventDefault();
      if (!open) {
        setDismissed(false);
        setActive(event.key === 'ArrowDown' ? 0 : suggestions.length - 1);
        return;
      }
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((prev) => (prev + step + suggestions.length) % suggestions.length);
    } else if (event.key === 'Enter' && open && active >= 0) {
      event.preventDefault(); // choose the suggestion instead of submitting the form
      choose(suggestions[active]);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault(); // close the list only, not the dialog around it
      setDismissed(true);
      setActive(-1);
    }
  };

  return (
    <div className={cx(s.wrap, wrapperClassName)}>
      <Input
        ref={(node) => {
          input.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        spellCheck={false}
        {...rest}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => {
          setInner(event.currentTarget.value);
          setDismissed(false);
          setActive(-1);
          onChange?.(event);
        }}
        onKeyDown={keyDown}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          setActive(-1);
          onBlur?.(event);
        }}
      />
      {open && (
        <ul ref={list} id={listId} className={s.list} role="listbox" aria-label={listLabel}>
          {suggestions.map((email, index) => (
            <li
              key={email}
              id={`${listId}-${index}`}
              className={s.option}
              role="option"
              aria-selected={index === active}
              // Keep focus in the input so the list does not close before the click lands.
              onMouseDown={(event) => event.preventDefault()}
              // Pointing at a row makes it the active one, so there is never a second highlight.
              onMouseMove={() => setActive(index)}
              onClick={() => choose(email)}
            >
              <span>
                <span className={s.typed}>{email.slice(0, typedLength)}</span>
                {email.slice(typedLength)}
              </span>
            </li>
          ))}
        </ul>
      )}
      <VisuallyHidden role="status">{open ? countMessage(suggestions.length) : ''}</VisuallyHidden>
    </div>
  );
});
