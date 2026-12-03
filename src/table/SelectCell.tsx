import { Checkbox } from '../form/checkbox/Checkbox';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './DataTable.css';
import { toggleKey } from './selection';

export interface SelectCellProps {
  /** The key of this row. */
  rowKey: string;
  /** The name of this row, for the box: "Select Kita Trading". */
  rowName: string;
  selected: string[];
  onChange: (selected: string[]) => void;
}

/** The first cell of a row that can be selected: its box. */
export function SelectCell({ rowKey, rowName, selected, onChange }: SelectCellProps) {
  const { table } = useMessages();

  const handleChange = () => onChange(toggleKey(selected, rowKey));

  return (
    <td className={cx(s.cell, s.fit)}>
      <Checkbox
        size="sm"
        aria-label={table.selectRow(rowName)}
        checked={selected.includes(rowKey)}
        onChange={handleChange}
      />
    </td>
  );
}
