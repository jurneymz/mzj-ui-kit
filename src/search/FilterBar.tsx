import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Search.css';

export interface FilterBarProps extends ComponentPropsWithoutRef<'div'> {
  /** What is filtered: "Filter applications". The name of the group for screen readers. */
  label: string;
  /** A `SearchBox` and `FilterField`s. */
  children: ReactNode;
  /** What was found, in words: "12 of 48 applications". Read out when it changes. */
  result?: ReactNode;
  /** Puts every filter back. With it, "Clear filters" shows after the result. */
  onClear?: () => void;
}

/**
 * Above a table or a grid of cards: a search box and a few filters in a row, and under them what
 * was found. It lays them out and names them; the values are kept by the app.
 */
export function FilterBar({
  label,
  children,
  result,
  onClear,
  className,
  ...rest
}: FilterBarProps) {
  const { filter } = useMessages();

  return (
    <div role="group" aria-label={label} className={cx(s.filterBar, className)} {...rest}>
      <div className={s.filterControls}>{children}</div>
      <div className={s.filterSummary}>
        <p role="status" className={s.filterResult}>
          {result}
        </p>
        {onClear && (
          <Button variant="text" size="sm" onClick={onClear}>
            {filter.clear}
          </Button>
        )}
      </div>
    </div>
  );
}
