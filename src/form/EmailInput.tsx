import { forwardRef, useId, useState } from 'react';
import { Input, type InputProps } from './Input';

export interface EmailInputProps extends Omit<InputProps, 'type' | 'list'> {
  /**
   * Domains to offer once the user has typed "@", most likely first.
   * Example: ['example.co.jp', 'gmail.com']. Put your own organisation's domain at the front.
   */
  domains: readonly string[];
  /** How many suggestions to offer at most. */
  maxSuggestions?: number;
}

/** "hana@g" with ['gmail.com', 'example.com'] gives ['hana@gmail.com']. Nothing before the "@". */
export function suggestEmails(value: string, domains: readonly string[], max = 5): string[] {
  const at = value.indexOf('@');
  if (at < 1) return [];
  const local = value.slice(0, at);
  const typed = value.slice(at + 1).toLowerCase();
  return domains
    .filter((domain) => domain.toLowerCase().startsWith(typed) && domain.toLowerCase() !== typed)
    .slice(0, max)
    .map((domain) => `${local}@${domain}`);
}

/**
 * Email input that completes the domain. The list is the browser's own (`<datalist>`), so arrow keys,
 * touch and screen readers work as they do for any native suggestion; its look is up to the browser.
 * Saved addresses from the browser's autofill still appear as usual.
 */
export const EmailInput = forwardRef<HTMLInputElement, EmailInputProps>(function EmailInput(
  { domains, maxSuggestions, value, defaultValue, onChange, ...rest },
  ref,
) {
  const listId = useId();
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const current = value !== undefined ? String(value) : inner;
  const suggestions = suggestEmails(current, domains, maxSuggestions);

  return (
    <>
      <Input
        ref={ref}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        spellCheck={false}
        {...rest}
        list={listId}
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => {
          setInner(event.currentTarget.value);
          onChange?.(event);
        }}
      />
      <datalist id={listId}>
        {suggestions.map((email) => (
          <option key={email} value={email} />
        ))}
      </datalist>
    </>
  );
});
