import { Checkbox } from '../form/checkbox/Checkbox';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './DataTable.css';
import { selectedShare, toggleAll } from './selection';

export interface SelectAllCellProps {
  /** The keys of the rows that show. */
  keys: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

/**
 * The first header of a table whose rows can be selected: one box for all the rows that show.
 * With only some of them selected it shows a dash.
 */
export function SelectAllCell({ keys, selected, onChange }: SelectAllCellProps) {
  const { table } = useMessages();
  const share = selectedShare(keys, selected);

  const handleChange = () => onChange(toggleAll(keys, selected));

  return (
    <th scope="col" className={cx(s.headCell, s.fit)}>
      <Checkbox
        size="sm"
        aria-label={table.selectAll}
        // With no rows there is nothing to select: it says so, and stays where it is.
        aria-disabled={keys.length === 0 || undefined}
        checked={share === 'all'}
        indeterminate={share === 'some'}
        onChange={handleChange}
      />
    </th>
  );
}
