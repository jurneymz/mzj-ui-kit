import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../badge/Badge';
import { Banner } from '../banner/Banner';
import { Button } from '../button/Button';
import { ApplicationIcon, DocumentsIcon, HouseIcon, MeIcon } from '../icons';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { DataTable } from '../table/DataTable';
import { AppShell } from './AppShell';
import { NavItem } from './NavItem';
import { NavList } from './NavList';

interface Row {
  id: string;
  name: string;
  state: 'review' | 'done';
}
const rows: Row[] = [
  { id: 'A-1024', name: 'Hana Tanaka', state: 'review' },
  { id: 'A-1023', name: 'Kita Trading', state: 'done' },
  { id: 'A-1022', name: 'Sora Media', state: 'done' },
];

function Example() {
  const t = useStoryText();

  const nav = (
    <NavList>
      <NavItem href="#home" icon={<HouseIcon />}>
        <T>Home</T>
      </NavItem>
      <NavItem href="#applications" icon={<ApplicationIcon />} current>
        <T>Applications</T>
      </NavItem>
      <NavItem href="#documents" icon={<DocumentsIcon />}>
        <T>Documents</T>
      </NavItem>
      <NavItem href="#account" icon={<MeIcon />}>
        <T>My account</T>
      </NavItem>
    </NavList>
  );

  return (
    <AppShell
      title={<T>Application Desk</T>}
      actions={
        <Button variant="text" size="sm">
          <T>Sign out</T>
        </Button>
      }
      nav={nav}
    >
      <div className={st.page}>
        <h1 className={st.pageTitle}>
          <T>Applications</T>
        </h1>
        <Banner title={<T>Maintenance on 12 March</T>}>
          <T>The service is unavailable from 1:00 to 5:00.</T>
        </Banner>
        <DataTable<Row>
          caption={t('Applications received this week')}
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { id: 'id', header: t('Number'), rowHeader: true, cell: (row) => row.id },
            { id: 'name', header: t('Name'), cell: (row) => row.name },
            {
              id: 'state',
              header: t('State'),
              cell: (row) =>
                row.state === 'done' ? (
                  <Badge tone="success">{t('Done')}</Badge>
                ) : (
                  <Badge tone="info">{t('In review')}</Badge>
                ),
            },
          ]}
        />
      </div>
    </AppShell>
  );
}

/**
 * The frame of an app screen. Narrow the window (or pick a phone in the viewport toolbar):
 * the sidebar turns into a drawer behind the menu button. Press Tab once to see the skip link.
 */
const meta = {
  title: 'Examples/App shell',
  component: Example,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
