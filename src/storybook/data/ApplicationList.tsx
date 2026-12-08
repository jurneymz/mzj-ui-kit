import { useState, type ChangeEvent } from 'react';
import { Button } from '../../button/Button';
import { Select } from '../../form/select/Select';
import { FilterBar } from '../../search/FilterBar';
import { FilterField } from '../../search/FilterField';
import { SearchBox } from '../../search/SearchBox';
import { DataTable } from '../../table/DataTable';
import { SelectionBar } from '../../table/SelectionBar';
import {
  findApplications,
  sampleApplications,
  type SampleApplication,
  type StateFilter,
} from './sampleApplications';
import { StateBadge } from './StateBadge';
import { useStoryText } from '../storyLocale';
import * as st from '../story.css';
import { T } from '../T';

export interface ApplicationListProps {
  /** The rows that are selected when the story opens. */
  initialSelected?: string[];
}

/**
 * A list to search, filter and select from. The story keeps what was typed, the filter and the
 * selected rows, as a screen would, and finds the rows itself, as an app or a server would.
 * The selection is kept by key, so a row stays selected while a filter hides it.
 */
export function ApplicationList({ initialSelected = [] }: ApplicationListProps) {
  const t = useStoryText();
  const [query, setQuery] = useState('');
  const [state, setState] = useState<StateFilter>('all');
  const [selected, setSelected] = useState(initialSelected);

  const rows = findApplications(query, state);

  const handleState = (event: ChangeEvent<HTMLSelectElement>) => {
    setState(event.currentTarget.value as StateFilter);
  };
  const handleClearFilters = () => {
    setQuery('');
    setState('all');
  };
  const handleClearSelection = () => setSelected([]);

  return (
    <div className={st.page}>
      <FilterBar
        label={t('Filter applications')}
        result={`${t('Applications')}: ${rows.length} / ${sampleApplications.length}`}
        onClear={handleClearFilters}
      >
        <SearchBox label={t('Search applications')} value={query} onValueChange={setQuery} />
        <FilterField label={t('State')}>
          <Select value={state} onChange={handleState}>
            <option value="all">{t('All')}</option>
            <option value="review">{t('In review')}</option>
            <option value="done">{t('Done')}</option>
          </Select>
        </FilterField>
      </FilterBar>

      <div className={st.tableWithBar}>
        <SelectionBar count={selected.length} onClear={handleClearSelection}>
          <Button variant="outline" size="sm">
            <T>Download</T>
          </Button>
          <Button variant="outline" size="sm">
            <T>Delete</T>
          </Button>
        </SelectionBar>
        <DataTable<SampleApplication>
          caption={t('Applications to search, filter and select')}
          rows={rows}
          rowKey={(row) => row.id}
          selection={{ selected, onChange: setSelected, rowName: (row) => row.applicant }}
          columns={[
            { id: 'id', header: t('Number'), fit: true, cell: (row) => row.id },
            {
              id: 'applicant',
              header: t('Applicant'),
              rowHeader: true,
              cell: (row) => row.applicant,
            },
            {
              id: 'state',
              header: t('State'),
              fit: true,
              cell: (row) => <StateBadge state={row.state} />,
            },
            { id: 'received', header: t('Received on'), fit: true, cell: (row) => row.received },
          ]}
        />
      </div>
    </div>
  );
}
