import { cx } from '../theme/cx';
import * as s from './DataTable.css';
import type { Column } from './DataTable';

export interface DataCellProps<Row> {
  column: Column<Row>;
  row: Row;
}

/** One cell of a row. The cell that names the row is a <th>, so screen readers read it with the others. */
export function DataCell<Row>({ column, row }: DataCellProps<Row>) {
  if (column.rowHeader) {
    return (
      <th scope="row" className={cx(s.rowHeader, column.fit && s.fit)}>
        {column.cell(row)}
      </th>
    );
  }
  return <td className={cx(s.cell, column.fit && s.fit)}>{column.cell(row)}</td>;
}
