export interface SampleApplication {
  id: string;
  applicant: string;
  state: 'review' | 'done';
  received: string;
}

/** Made-up applications for the list that is searched, filtered and selected from. */
export const sampleApplications: SampleApplication[] = [
  { id: 'A-1041', applicant: 'Kita Trading', state: 'review', received: '2026-03-14' },
  { id: 'A-1040', applicant: 'Sora Media', state: 'done', received: '2026-03-13' },
  { id: 'A-1039', applicant: 'Hana Tanaka', state: 'review', received: '2026-03-12' },
  { id: 'A-1038', applicant: 'Minato Foods', state: 'done', received: '2026-03-10' },
  { id: 'A-1037', applicant: 'Kita Logistics', state: 'review', received: '2026-03-08' },
];

export type StateFilter = 'all' | SampleApplication['state'];

/** The applications whose applicant has the words in its name and whose state is the one asked for. */
export function findApplications(query: string, state: StateFilter): SampleApplication[] {
  const words = query.trim().toLowerCase();
  return sampleApplications.filter((application) => {
    if (!application.applicant.toLowerCase().includes(words)) return false;
    if (state === 'all') return true;
    return application.state === state;
  });
}
