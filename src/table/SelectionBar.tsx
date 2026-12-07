import { useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './DataTable.css';

export interface SelectionBarProps extends ComponentPropsWithoutRef<'div'> {
  /** How many rows are selected. */
  count: number;
  /** Empties the selection. */
  onClear: () => void;
  /** What can be done with the selected rows: `Button`s. They only show with something selected. */
  children: ReactNode;
}

/**
 * Goes above a `DataTable` with `selection`: "3 selected", the things to do with them, and
 * "Clear selection". Keep it there with nothing selected too: it then says how to begin, and the
 * table does not jump when the first row is selected.
 */
export function SelectionBar({ count, onClear, children, className, ...rest }: SelectionBarProps) {
  const { table } = useMessages();
  const bar = useRef<HTMLDivElement>(null);

  // "Clear selection" goes away with the selection. The focus moves to the bar, which then
  // says how to begin again; left alone, it would fall back to the top of the page.
  const handleClear = () => {
    onClear();
    bar.current?.focus();
  };

  let content = <p className={s.selectionHint}>{table.noneSelected}</p>;
  if (count > 0) {
    content = (
      <>
        <p className={s.selectionCount}>{table.selected(count)}</p>
        <div className={s.selectionActions}>{children}</div>
        <Button variant="text" size="sm" className={s.selectionClear} onClick={handleClear}>
          {table.clearSelection}
        </Button>
      </>
    );
  }

  return (
    <div
      ref={bar}
      tabIndex={-1}
      role="group"
      aria-label={table.selection}
      aria-live="polite"
      className={cx(s.selectionBar, className)}
      {...rest}
    >
      {content}
    </div>
  );
}
