import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import { CellText } from './CellText';
import { DataTable, type TableSort } from './DataTable';

interface Row {
  id: string;
  name: string;
  code: string;
  country: 'Canada' | 'India' | 'Japan';
}
const rows: Row[] = [
  { id: '1', name: 'Kita Trading', code: 'CAD', country: 'Canada' },
  { id: '2', name: 'Sora Media', code: 'INR', country: 'India' },
  { id: '3', name: 'Hana Tanaka', code: 'JPY', country: 'Japan' },
];

function sorted(sort: TableSort | undefined) {
  if (!sort) return rows;
  const key = sort.columnId === 'currency' ? 'code' : 'name';
  const ordered = [...rows].sort((one, other) => one[key].localeCompare(other[key]));
  if (sort.direction === 'descending') ordered.reverse();
  return ordered;
}

interface ExampleProps {
  /** The headers of "Name" and "Currency" become buttons that sort the rows. */
  sortable?: boolean;
}

/**
 * A plain table. With `sortable` columns the header is a button: the table says which column was
 * asked for, and the story sorts the rows, as an app or a server would. The last column is `fit`:
 * as narrow as its button.
 */
function Example({ sortable = false }: ExampleProps) {
  const t = useStoryText();
  const [sort, setSort] = useState<TableSort>();

  return (
    <DataTable<Row>
      caption={t('Three sample rows')}
      rows={sorted(sort)}
      rowKey={(row) => row.id}
      sort={sort}
      onSortChange={setSort}
      columns={[
        { id: 'name', header: t('Name'), rowHeader: true, sortable, cell: (row) => row.name },
        {
          id: 'currency',
          header: t('Currency'),
          sortable,
          cell: (row) => <CellText primary={row.code} secondary={t(row.country)} />,
        },
        {
          id: 'action',
          header: t('Action'),
          fit: true,
          cell: (row) => (
            <Button variant="outline" size="sm" aria-label={`${t('View')}: ${row.name}`}>
              <T>View</T>
            </Button>
          ),
        },
      ]}
    />
  );
}

const meta = { title: 'Parts/Data/DataTable', component: Example } satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sortable: Story = { args: { sortable: true } };
