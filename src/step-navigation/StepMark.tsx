import { AttentionFillIcon, CompleteFillIcon, EditIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { visuallyHidden } from '../theme/VisuallyHidden.css';
import type { StepMarkKind } from './StepItem';
import * as s from './StepNavigation.css';

export interface StepMarkProps {
  /** `done` for a finished step; otherwise what was said about the step. */
  kind: StepMarkKind | 'done';
}

/**
 * What stands at the circle of a step besides its number, as in the DADS step navigation: a tick
 * when it is done; an icon and a word under the circle when it failed or is being edited; words for
 * screen readers when it was skipped (the dashed circle says so to the eye).
 */
export function StepMark({ kind }: StepMarkProps) {
  const { stepNavigation } = useMessages();

  if (kind === 'done') {
    return (
      <>
        <CompleteFillIcon className={s.mark.done} />
        <span className={visuallyHidden}>{stepNavigation.done}</span>
      </>
    );
  }
  if (kind === 'error') {
    return (
      <>
        <AttentionFillIcon className={s.mark.error} />
        <span className={s.markLabel}>{stepNavigation.error}</span>
      </>
    );
  }
  if (kind === 'editing') {
    return (
      <>
        <EditIcon className={s.mark.editing} />
        <span className={s.markLabel}>{stepNavigation.editing}</span>
      </>
    );
  }
  return <span className={visuallyHidden}>{stepNavigation.skipped}</span>;
}
