import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './RefChip.css';

export interface RefChipProps {
  branch: string;
  sha: string;
  /** Read out before each value so "main a3f7c1d" is not a bare string of words. */
  labels?: { branch: string; sha: string };
}

/** "main · a3f7c1d" pill. */
export function RefChip({
  branch,
  sha,
  labels = { branch: 'Branch', sha: 'commit' },
}: RefChipProps) {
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
