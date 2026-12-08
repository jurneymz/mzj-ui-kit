import { useState } from 'react';
import { Pagination } from '@/pagination/Pagination';
import { DataTable } from '@/table/DataTable';
import type { StoryText } from '@/storybook/storyDictionary';
import { useStoryText } from '@/storybook/storyLocale';
import * as st from '@/storybook/story.css';

interface HistoryRow {
  date: string;
  event: StoryText;
}

const HISTORY: HistoryRow[] = [
  { date: '2026-03-14', event: 'Review started' },
  { date: '2026-03-13', event: 'Documents checked' },
  { date: '2026-03-12', event: 'Bank account confirmed' },
  { date: '2026-03-10', event: 'Documents added' },
  { date: '2026-03-08', event: 'Application received' },
];
const PER_PAGE = 2;

/** The history of the sample application, two rows at a time, with `Pagination` under the table. */
export function ApplicationHistory() {
  const t = useStoryText();
  const [page, setPage] = useState(1);

  const pageCount = Math.ceil(HISTORY.length / PER_PAGE);
  const rows = HISTORY.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className={st.tableWithPages}>
      <DataTable<HistoryRow>
        caption={t('What happened to this application')}
        rows={rows}
        rowKey={(row) => row.date}
        columns={[
          { id: 'date', header: t('Date'), rowHeader: true, fit: true, cell: (row) => row.date },
          { id: 'event', header: t('Event'), cell: (row) => t(row.event) },
        ]}
      />
      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
    </div>
  );
}
