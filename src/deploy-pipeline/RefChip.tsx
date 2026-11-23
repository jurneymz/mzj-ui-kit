import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './RefChip.css';
import { useMessages } from '../locale/LocaleContext';

export interface RefChipProps {
  branch: string;
  sha: string;
  /** Read out before each value so "main a3f7c1d" is not a bare string of words. */
  labels?: { branch: string; sha: string };
}

/** "main · a3f7c1d" pill. */
export function RefChip({ branch, sha, labels: labelsProp }: RefChipProps) {
  const { pipeline } = useMessages();
  const labels = { branch: pipeline.branch, sha: pipeline.commit, ...labelsProp };
  return (
    <span className={s.chip}>
      <span>
        <VisuallyHidden>{labels.branch} </VisuallyHidden>
        {branch}
      </span>
      <span aria-hidden="true">·</span>
      <span className={s.sha}>
        <VisuallyHidden>{labels.sha} </VisuallyHidden>
        {sha}
      </span>
    </span>
  );
}
