import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { CellText } from './CellText';
import { DataTable } from './DataTable';

interface Row {
  id: string;
  name: string;
  code: string;
  country: string;
}
const rows: Row[] = [
  { id: '1', name: 'Kita Trading', code: 'CAD', country: 'Canada' },
  { id: '2', name: 'Sora Media', code: 'INR', country: 'India' },
  { id: '3', name: 'Hana Tanaka', code: 'JPY', country: 'Japan' },
];

function Example() {
  return (
    <DataTable<Row>
      caption="Three sample rows"
      rows={rows}
      rowKey={(r) => r.id}
      columns={[
        { id: 'name', header: 'Name', rowHeader: true, cell: (r) => r.name },
        {
          id: 'country',
          header: 'Country',
          cell: (r) => <CellText primary={r.code} secondary={`${r.code} ${r.country}`} />,
        },
        {
          id: 'action',
          header: 'Action',
          cell: (r) => (
            <Button variant="outline" size="sm" aria-label={`View ${r.name}`}>
              View
            </Button>
          ),
        },
      ]}
    />
  );
}

const meta = { title: 'Parts/Data/DataTable', component: Example } satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
