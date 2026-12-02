import { useId, type ReactNode } from 'react';
import { DataCell } from './DataCell';
import * as s from './DataTable.css';
import { HeadCell } from './HeadCell';

export interface Column<Row> {
  id: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  /** Marks the cell that names the row, so screen readers read it with every other cell. */
  rowHeader?: boolean;
  /**
   * As narrow as what is in it, on one line: a date, a number, a state, a button. The columns
   * without it share the room that is left.
   */
  fit?: boolean;
  /** The header becomes a button that asks for the rows to be sorted by this column. */
  sortable?: boolean;
}

export type SortDirection = 'ascending' | 'descending';

export interface TableSort {
  /** The `id` of the column the rows are sorted by. */
  columnId: string;
  direction: SortDirection;
}

export interface DataTableProps<Row> {
  caption: ReactNode;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  /**
   * How the rows are sorted now. The table only shows it and asks for a change: sort `rows`
   * yourself, in the app or on the server, and give them back in that order.
   */
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
}

/** Plain semantic table. Put buttons in a cell instead of making the whole row clickable. */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
}: DataTableProps<Row>) {
  const captionId = useId();

  return (
    // A table wider than its place scrolls sideways. Keyboard users reach the scrolling with Tab,
    // which is why the wrapper can be focused and is named after the caption.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={s.root} role="region" aria-labelledby={captionId} tabIndex={0}>
      <table className={s.table}>
        <caption id={captionId} className={s.caption}>
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <HeadCell key={column.id} column={column} sort={sort} onSortChange={onSortChange} />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className={s.row}>
              {columns.map((column) => (
                <DataCell key={column.id} column={column} row={row} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
