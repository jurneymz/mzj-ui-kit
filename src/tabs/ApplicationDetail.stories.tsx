import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '../app-shell/AppShell';
import { NavItem } from '../app-shell/NavItem';
import { NavList } from '../app-shell/NavList';
import { Breadcrumbs } from '../breadcrumbs/Breadcrumbs';
import { EmptyState } from '../empty-state/EmptyState';
import { ApplicationIcon, HouseIcon } from '../icons';
import { ApplicationHistory } from '../storybook/data/ApplicationHistory';
import { StateBadge } from '../storybook/data/StateBadge';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { SummaryList } from '../summary-list/SummaryList';
import { Tabs } from './Tabs';

/**
 * The page of one record, from parts: `Breadcrumbs` above the title say where it is, `Tabs` split
 * what there is to see, and the history tab has a `DataTable` with `Pagination` under it.
 */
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
    </NavList>
  );

  const details = (
    <SummaryList
      items={[
        { label: t('Number'), value: 'A-1024' },
        { label: t('Name'), value: 'Hana Tanaka' },
        { label: t('State'), value: <StateBadge state="review" /> },
      ]}
    />
  );
  const files = (
    <EmptyState title={<T>No files yet.</T>}>
      <T>Files the applicant sends appear here.</T>
    </EmptyState>
  );

  return (
    <AppShell title={<T>Application Desk</T>} nav={nav}>
      <div className={st.page}>
        <Breadcrumbs
          items={[
            { label: t('Home'), href: '#home' },
            { label: t('Applications'), href: '#applications' },
            { label: 'A-1024' },
          ]}
        />
        <h1 className={st.pageTitle}>
          <T>Application A-1024</T>
        </h1>
        <Tabs
          label={t('Application details')}
          items={[
            { id: 'details', label: t('Details'), content: details },
            { id: 'history', label: t('History'), content: <ApplicationHistory /> },
            { id: 'files', label: t('Files'), content: files },
          ]}
        />
      </div>
    </AppShell>
  );
}

const meta = {
  title: 'Examples/Screens/Record page',
  component: Example,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
