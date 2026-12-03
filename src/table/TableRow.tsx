import { cx } from '../theme/cx';
import { DataCell } from './DataCell';
import type { Column, TableSelection } from './DataTable';
import * as s from './DataTable.css';
import { SelectCell } from './SelectCell';

export interface TableRowProps<Row> {
  row: Row;
  /** The key of this row. */
  rowKey: string;
  columns: Column<Row>[];
  selection?: TableSelection<Row>;
}

/** One row of a `DataTable`: its box when rows can be selected, then a cell for each column. */
export function TableRow<Row>({ row, rowKey, columns, selection }: TableRowProps<Row>) {
  let box;
  let isSelected = false;
  if (selection) {
    isSelected = selection.selected.includes(rowKey);
    box = (
      <SelectCell
        rowKey={rowKey}
        rowName={selection.rowName(row)}
        selected={selection.selected}
        onChange={selection.onChange}
      />
    );
  }

  return (
    <tr className={cx(s.row, isSelected && s.rowSelected)}>
      {box}
      {columns.map((column) => (
        <DataCell key={column.id} column={column} row={row} />
      ))}
    </tr>
  );
}
