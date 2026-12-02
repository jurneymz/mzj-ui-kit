import { cx } from '../theme/cx';
import type { Column, TableSort } from './DataTable';
import * as s from './DataTable.css';
import { SortIcon } from './SortIcon';

export interface HeadCellProps<Row> {
  column: Column<Row>;
  /** How the table is sorted now. */
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
}

/**
 * The header of one column. A sortable one is a button: the first press sorts upward, the next one
 * turns it round. `aria-sort` tells screen readers which column the rows are sorted by.
 */
export function HeadCell<Row>({ column, sort, onSortChange }: HeadCellProps<Row>) {
  const className = cx(s.headCell, column.fit && s.fit);

  if (!column.sortable) {
    return (
      <th scope="col" className={className}>
        {column.header}
      </th>
    );
  }

  let direction: TableSort['direction'] | undefined;
  if (sort) {
    if (sort.columnId === column.id) direction = sort.direction;
  }

  const handleClick = () => {
    let next: TableSort['direction'] = 'ascending';
    if (direction === 'ascending') next = 'descending';
    onSortChange?.({ columnId: column.id, direction: next });
  };

  return (
    <th scope="col" className={className} aria-sort={direction ?? 'none'}>
      <button type="button" className={s.sortButton} onClick={handleClick}>
        {column.header}
        <SortIcon direction={direction} />
      </button>
    </th>
  );
}
