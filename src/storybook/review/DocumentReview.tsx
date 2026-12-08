import { useState } from 'react';
import { ActionBar } from '../../action-bar/ActionBar';
import { AppShell } from '../../app-shell/AppShell';
import { Banner } from '../../banner/Banner';
import { Button } from '../../button/Button';
import { Radio } from '../../form/radio/Radio';
import { RadioGroup } from '../../form/radio/RadioGroup';
import { ProgressCount } from '../../progress/ProgressCount';
import { FindingList } from '../../review/FindingList';
import { FindingSummary } from '../../review/FindingSummary';
import { SidePanel } from '../../side-panel/SidePanel';
import { SplitLayout } from '../../side-panel/SplitLayout';
import { toggleKey } from '../../table/selection';
import { ReviewedDocument } from './ReviewedDocument';
import { ReviewFinding } from './ReviewFinding';
import { findingsOf, sampleFindings, type SampleFinding } from './reviewSample';
import { useStoryText } from '../storyLocale';
import { T } from '../T';
import * as st from '../story.css';

export interface DocumentReviewProps {
  /** The numbers of the findings that are ticked when the story opens. */
  initialHandled?: number[];
}

const required = findingsOf('required');
const recommended = findingsOf('recommended');

/**
 * A document and what a review found in it, side by side, with a bar at the bottom that says how
 * far the person is. The story keeps which findings are dealt with, as a screen would.
 */
export function DocumentReview({ initialHandled = [] }: DocumentReviewProps) {
  const t = useStoryText();
  const [handled, setHandled] = useState(initialHandled.map(String));
  const [display, setDisplay] = useState('reasons');

  const isHandled = (finding: SampleFinding) => handled.includes(String(finding.index));
  const handleToggle = (index: number) => setHandled(toggleKey(handled, String(index)));
  const left = required.filter((finding) => !isHandled(finding)).length;

  const card = (finding: SampleFinding) => (
    <ReviewFinding
      key={finding.index}
      finding={finding}
      withReason={display === 'reasons'}
      handled={isHandled(finding)}
      onToggle={handleToggle}
    />
  );

  // While something required is left, the button says so and cannot be pressed.
  let confirm = t('Confirm');
  if (left > 0) confirm = t('Required findings left: ') + left;

  const panel = (
    <SidePanel title={<T>Findings</T>}>
      <div className={st.panelStack}>
        <FindingSummary
          required={required.length}
          recommended={recommended.length}
          otherLabel={<T>To fill in</T>}
          other={1}
        />
        <RadioGroup
          legend={<T>Display</T>}
          orientation="horizontal"
          value={display}
          onChange={setDisplay}
        >
          <Radio value="short">
            <T>Findings only</T>
          </Radio>
          <Radio value="reasons">
            <T>With reasons</T>
          </Radio>
        </RadioGroup>
        <FindingList severity="required" note={<T>Deal with these before you confirm.</T>}>
          {required.map(card)}
        </FindingList>
        <FindingList severity="recommended" note={<T>You can confirm without these.</T>}>
          {recommended.map(card)}
        </FindingList>
      </div>
    </SidePanel>
  );

  return (
    <AppShell title={<T>Application Desk</T>}>
      <SplitLayout panel={panel}>
        <div className={st.page}>
          <Banner
            title={<T>Your draft is not changed. Only the corrections you accept are applied.</T>}
          />
          <ReviewedDocument />
        </div>
      </SplitLayout>
      <ActionBar action={<Button aria-disabled={left > 0}>{confirm}</Button>}>
        <ProgressCount label={<T>Handled</T>} value={handled.length} max={sampleFindings.length} />
      </ActionBar>
    </AppShell>
  );
}
