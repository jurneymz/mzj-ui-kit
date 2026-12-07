import { forwardRef } from 'react';
import { useMessages } from '../../locale/LocaleContext';
import { cx } from '../../theme/cx';
import { VisuallyHidden } from '../../theme/VisuallyHidden';
import { Input, type InputProps } from '../input/Input';
import * as list from '../listbox.css';
import * as s from './Combobox.css';
import { ComboboxRow } from './ComboboxRow';
import { useCombobox, type ComboboxOption } from './useCombobox';

export interface ComboboxProps extends Omit<
  InputProps,
  'value' | 'defaultValue' | 'onChange' | 'role' | 'list' | 'type'
> {
  /** What can be chosen. The label is shown and searched; the value is stored. */
  options: readonly ComboboxOption[];
  /** The chosen option value, when the parent keeps it. "" means nothing is chosen. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** With a name, the chosen value (not the label) is sent with the form. */
  name?: string;
  /** Accessible name of the list of choices. */
  listLabel?: string;
  /** Class for the wrapper that positions the list. `className` goes to the input itself. */
  wrapperClassName?: string;
}

/**
 * A select for a long list: type to narrow it down, then choose.
 * Only an option can be chosen; text that matches none is dropped when the field is left.
 * Keyboard: type, Down/Up to move, Enter to choose, Esc to close.
 * For a list short enough to scan (up to about ten), use `Select`.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  { options, value, defaultValue, onChange, onBlur, name, listLabel, wrapperClassName, ...rest },
  ref,
) {
  const messages = useMessages();
  const combobox = useCombobox({ options, value, defaultValue, onChange, onBlur });
  const { open, listId, matches } = combobox;

  // Read out while the list is open: how many choices there are, or that there are none.
  let announcement = '';
  if (open) announcement = messages.combobox.count(matches.length);
  const nothingMatches = open && matches.length === 0;
  if (nothingMatches) announcement = messages.combobox.empty;

  return (
    <div className={cx(s.root, wrapperClassName)}>
      <Input ref={ref} {...rest} {...combobox.inputProps} />
      {open && matches.length > 0 && (
        <ul
          id={listId}
          className={list.list}
          role="listbox"
          aria-label={listLabel ?? messages.combobox.listLabel}
        >
          {matches.map((option, index) => (
            <ComboboxRow
              key={option.value}
              id={`${listId}-${index}`}
              option={option}
              index={index}
              active={index === combobox.active}
              onPoint={combobox.point}
              onChoose={combobox.choose}
              onMouseDown={combobox.keepFocus}
            />
          ))}
        </ul>
      )}
      {open && matches.length === 0 && (
        <div className={cx(list.list, list.empty)}>{messages.combobox.empty}</div>
      )}
      <VisuallyHidden role="status">{announcement}</VisuallyHidden>
      {name && <input type="hidden" name={name} value={combobox.chosen} />}
    </div>
  );
});
