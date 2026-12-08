import type { Meta, StoryObj } from '@storybook/react-vite';
import { findingsOf } from '../storybook/review/reviewSample';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Finding } from './Finding';
import { FindingList } from './FindingList';
import { FindingMark } from './FindingMark';
import { FindingSummary } from './FindingSummary';

const required = findingsOf('required');
const recommended = findingsOf('recommended');

/**
 * What a review found in a document. `FindingSummary` counts the findings, a `FindingList` holds
 * those of one severity, and a `Finding` is one of them: its number, how much it weighs, where
 * it is and what it rests on, then what is wrong. Its `FindingMark` in the text carries the same
 * number and jumps to it.
 * The severity is always a word ("Required", "Recommended"); the colour only adds to it.
 */
function Example() {
  const t = useStoryText();

  return (
    <div className={st.panelStack}>
      <p className={st.answerText}>
        <T>We will make our shop easier to enter for wheelchair users.</T>{' '}
        <FindingMark index={1} severity="required" href="#finding-1">
          <T>No building work is planned.</T>
        </FindingMark>{' '}
        <T>Equipment 800,000 yen,</T>{' '}
        <FindingMark index={3} severity="recommended" href="#finding-3">
          <T>building work 400,000 yen.</T>
        </FindingMark>
      </p>

      <FindingSummary required={required.length} recommended={recommended.length} />
      <FindingList severity="required" note={<T>Deal with these before you confirm.</T>}>
        {required.map((finding) => (
          <Finding
            key={finding.index}
            id={`finding-${finding.index}`}
            index={finding.index}
            severity="required"
            where={t(finding.where)}
            basis={t(finding.basis)}
            title={t(finding.title)}
          >
            {t(finding.reason)}
          </Finding>
        ))}
      </FindingList>
      <FindingList severity="recommended" note={<T>You can confirm without these.</T>}>
        {recommended.map((finding) => (
          <Finding
            key={finding.index}
            id={`finding-${finding.index}`}
            index={finding.index}
            severity="recommended"
            where={t(finding.where)}
            basis={t(finding.basis)}
            title={t(finding.title)}
          />
        ))}
      </FindingList>
    </div>
  );
}

const meta = {
  title: 'Parts/Chat and AI/Finding',
  component: Example,
  decorators: [
    (Story) => (
      <div className={st.article}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
