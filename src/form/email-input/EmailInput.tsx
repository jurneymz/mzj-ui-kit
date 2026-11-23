import { forwardRef } from 'react';
import { cx } from '../../theme/cx';
import { useMergedRefs } from '../../theme/useMergedRefs';
import { VisuallyHidden } from '../../theme/VisuallyHidden';
import * as s from './EmailInput.css';
import { Suggestion } from './EmailSuggestion';
import { Input, type InputProps } from '../input/Input';
import { useEmailCombobox } from './useEmailCombobox';
import { useMessages } from '../../locale/LocaleContext';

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

/** What every email field should have: the email keyboard on phones, autofill, and no auto-correct. */
const emailAttributes = {
  type: 'email',
  inputMode: 'email',
  autoComplete: 'email',
  autoCapitalize: 'off',
  spellCheck: false,
} as const;

/**
 * Email input that completes the domain after "@" from a list under the field.
 * Keyboard: Down/Up to move, Enter to choose, Esc to close. Any other address can still be typed.
 * The behaviour lives in `useEmailCombobox`; this file is only the markup.
 */
export const EmailInput = forwardRef<HTMLInputElement, EmailInputProps>(function EmailInput(
  {
    domains,
    maxSuggestions,
    listLabel,
    countMessage,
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
  const combobox = useEmailCombobox({
    domains,
    maxSuggestions,
    value,
    defaultValue,
    onChange,
    onKeyDown,
    onFocus,
    onBlur,
  });
  const { open, listId, suggestions } = combobox;
  const inputRef = useMergedRefs(combobox.inputRef, ref);

  // Built-in wording comes from the locale; a prop replaces it.
  const messages = useMessages();
  const listName = listLabel ?? messages.email.listLabel;
  const count = countMessage ?? messages.email.count;

  return (
    <div className={cx(s.wrap, wrapperClassName)}>
      {/* Later spreads win: defaults first, then the caller's props, then what the list needs. */}
      <Input ref={inputRef} {...emailAttributes} {...rest} {...combobox.inputProps} />
      {open && (
        <ul id={listId} className={s.list} role="listbox" aria-label={listName}>
          {suggestions.map((email, index) => (
            <Suggestion
              key={email}
              id={`${listId}-${index}`}
              email={email}
              typedLength={combobox.typedLength}
              active={index === combobox.active}
              onPoint={() => combobox.point(index)}
              onChoose={() => combobox.choose(email)}
              onMouseDown={combobox.keepFocus}
            />
          ))}
        </ul>
      )}
      <VisuallyHidden role="status">{open && count(suggestions.length)}</VisuallyHidden>
    </div>
  );
});
