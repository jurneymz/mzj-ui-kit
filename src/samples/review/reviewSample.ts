import type { FindingSeverity } from '@/review/severity';
import type { StoryText } from '@/storybook/storyDictionary';

export interface SampleFinding {
  index: number;
  severity: FindingSeverity;
  where: StoryText;
  basis: StoryText;
  title: StoryText;
  reason: StoryText;
}

/** What a made-up review found in the made-up application of the Document review story. */
export const sampleFindings: SampleFinding[] = [
  {
    index: 1,
    severity: 'required',
    where: '1 Purpose',
    basis: 'Rule',
    title: 'It says no building work is planned, but the budget lists building work.',
    reason: 'The purpose and the budget of an application must agree.',
  },
  {
    index: 2,
    severity: 'required',
    where: '2 Period',
    basis: 'Guide',
    title: 'Write the start and the end of the period as dates.',
    reason: 'The guide asks for both dates, for example 1 April 2026 to 31 March 2027.',
  },
  {
    index: 3,
    severity: 'recommended',
    where: '3 Budget',
    basis: 'Guide',
    title: 'Attach an estimate for building work over 300,000 yen.',
    reason: 'Applications with an estimate are decided sooner.',
  },
];

export const findingsOf = (severity: FindingSeverity) =>
  sampleFindings.filter((finding) => finding.severity === severity);
