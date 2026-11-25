import * as s from './DataTable.css';
import type { Column } from './DataTable';

/** One cell of a row. The cell that names the row is a <th>, so screen readers read it with the others. */
export function DataCell<Row>({ column, row }: { column: Column<Row>; row: Row }) {
  if (column.rowHeader) {
    return (
      <th scope="row" className={s.rowHeader}>
        {column.cell(row)}
      </th>
    );
  }
  return <td className={s.cell}>{column.cell(row)}</td>;
}
