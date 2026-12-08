import { Checkbox } from '@/form/checkbox/Checkbox';
import { Finding } from '@/review/Finding';
import type { SampleFinding } from './reviewSample';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

export interface ReviewFindingProps {
  finding: SampleFinding;
  /** Show why, under the finding. */
  withReason: boolean;
  handled: boolean;
  onToggle: (index: number) => void;
}

/** Story helper: one finding of the sample, with its reason and a box to tick when it is dealt with. */
export function ReviewFinding({ finding, withReason, handled, onToggle }: ReviewFindingProps) {
  const t = useStoryText();
  const handleChange = () => onToggle(finding.index);

  return (
    <Finding
      id={`finding-${finding.index}`}
      index={finding.index}
      severity={finding.severity}
      where={t(finding.where)}
      basis={t(finding.basis)}
      title={t(finding.title)}
    >
      {withReason && <p className={st.answerText}>{t(finding.reason)}</p>}
      <Checkbox size="sm" checked={handled} onChange={handleChange}>
        <T>Handled</T>
      </Checkbox>
    </Finding>
  );
}
