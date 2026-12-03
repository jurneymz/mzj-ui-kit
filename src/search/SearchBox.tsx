import type { ChangeEvent, ComponentPropsWithoutRef, SubmitEvent } from 'react';
import { Button } from '../button/Button';
import { Input, type ControlSize } from '../form/input/Input';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Search.css';

export interface SearchBoxProps extends Omit<
  ComponentPropsWithoutRef<'form'>,
  'onSubmit' | 'onChange' | 'children'
> {
  /** What is searched: "Search applications". The name of the box for screen readers. */
  label: string;
  /** What is typed. The app keeps it, so the address bar or a store can hold it too. */
  value: string;
  onValueChange: (value: string) => void;
  /**
   * Called on Enter and on the Search button. Left out: there is no button, and the list is
   * expected to follow the typing (`onValueChange`).
   */
  onSearch?: (value: string) => void;
  /** Height of the box and the button: lg 56px, md 48px (default), sm 40px. */
  size?: ControlSize;
}

/**
 * The DADS search box: a text box and a Search button, as one `search` landmark.
 * It only says what was typed and when to search: finding things is the app's or the server's.
 */
export function SearchBox({
  label,
  value,
  onValueChange,
  onSearch,
  size = 'md',
  className,
  ...rest
}: SearchBoxProps) {
  const { search } = useMessages();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onValueChange(event.currentTarget.value);
  };
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(value.trim());
  };

  return (
    <form role="search" className={cx(s.searchBox, className)} onSubmit={handleSubmit} {...rest}>
      <Input
        type="search"
        size={size}
        className={s.searchInput}
        aria-label={label}
        value={value}
        onChange={handleChange}
      />
      {onSearch && (
        <Button type="submit" size={size}>
          {search.submit}
        </Button>
      )}
    </form>
  );
}
