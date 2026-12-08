import { Badge } from '@/badge/Badge';
import { Button } from '@/button/Button';
import { FindingMark } from '@/review/FindingMark';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

/**
 * Story helper: the document under review, as the person wrote it. The words a finding is
 * about carry its `FindingMark`; a part that is still empty says so and offers a button.
 */
export function ReviewedDocument() {
  return (
    <article className={st.sheet}>
      <h2 className={st.pageTitle}>
        <T>Application for a subsidy</T>
      </h2>

      <div className={st.missing}>
        <div className={st.missingName}>
          <h3 className={st.sampleTitle}>
            <T>Applicant</T>
          </h3>
          <Badge tone="error">
            <T>Fill this in</T>
          </Badge>
        </div>
        <Button variant="outline" size="sm">
          <T>Fill in</T>
        </Button>
      </div>

      <div className={st.sheetPart}>
        <h3 className={st.sampleTitle}>
          <T>1 Purpose</T>
        </h3>
        <p className={st.answerText}>
          <T>We will make our shop easier to enter for wheelchair users.</T>{' '}
          <FindingMark index={1} severity="required" href="#finding-1">
            <T>No building work is planned.</T>
          </FindingMark>
        </p>
      </div>

      <div className={st.sheetPart}>
        <h3 className={st.sampleTitle}>
          <T>2 Period</T>
        </h3>
        <p className={st.answerText}>
          <FindingMark index={2} severity="required" href="#finding-2">
            <T>From April</T>
          </FindingMark>
        </p>
      </div>

      <div className={st.sheetPart}>
        <h3 className={st.sampleTitle}>
          <T>3 Budget</T>
        </h3>
        <p className={st.answerText}>
          <T>Equipment 800,000 yen,</T>{' '}
          <FindingMark index={3} severity="recommended" href="#finding-3">
            <T>building work 400,000 yen.</T>
          </FindingMark>
        </p>
      </div>
    </article>
  );
}
