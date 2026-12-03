import { useId, type ReactNode } from 'react';
import * as s from './DataTable.css';
import { HeadCell } from './HeadCell';
import { SelectAllCell } from './SelectAllCell';
import { TableRow } from './TableRow';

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

export interface TableSelection<Row> {
  /** The keys (`rowKey`) of the selected rows. Keep them in the app: they outlast a page of rows. */
  selected: string[];
  onChange: (selected: string[]) => void;
  /** The name of a row, for its box: "Select Kita Trading". */
  rowName: (row: Row) => string;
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
  /**
   * With it, every row starts with a box, and the header with one for all the rows that show.
   * What is done with the selected rows goes in a `SelectionBar` above the table.
   */
  selection?: TableSelection<Row>;
}

/** Plain semantic table. Put buttons in a cell instead of making the whole row clickable. */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
  selection,
}: DataTableProps<Row>) {
  const captionId = useId();
  const keys = rows.map(rowKey);

  let selectAll;
  if (selection) {
    selectAll = (
      <SelectAllCell keys={keys} selected={selection.selected} onChange={selection.onChange} />
    );
  }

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
            {selectAll}
            {columns.map((column) => (
              <HeadCell key={column.id} column={column} sort={sort} onSortChange={onSortChange} />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <TableRow
              key={keys[index]}
              row={row}
              rowKey={keys[index]}
              columns={columns}
              selection={selection}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
