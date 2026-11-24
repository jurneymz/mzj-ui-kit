import { useId, type ReactNode } from 'react';
import * as s from './DataTable.css';

export interface Column<Row> {
  id: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  /** Marks the cell that names the row, so screen readers read it with every other cell. */
  rowHeader?: boolean;
}

export interface DataTableProps<Row> {
  caption: ReactNode;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
}

/** Plain semantic table. Put buttons in a cell instead of making the whole row clickable. */
export function DataTable<Row>({ caption, columns, rows, rowKey }: DataTableProps<Row>) {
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
            {columns.map((c) => (
              <th key={c.id} scope="col" className={s.headCell}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className={s.row}>
              {columns.map((c) =>
                c.rowHeader ? (
                  <th key={c.id} scope="row" className={s.rowHeader}>
                    {c.cell(row)}
                  </th>
                ) : (
                  <td key={c.id} className={s.cell}>
                    {c.cell(row)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
