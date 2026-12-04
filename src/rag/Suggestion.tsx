import type { ReactNode } from 'react';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import * as s from './Suggestion.css';
import { SuggestionActions, type SuggestionActionsProps } from './SuggestionActions';
import type { DiffSettle } from './DiffRun';
import { TextDiff } from './TextDiff';

export interface SuggestionProps extends SuggestionActionsProps {
  /** What the suggestion is about, in a few words: "Deadline". */
  title?: ReactNode;
  /** The text as it was written. */
  before: string;
  /** The text as it is suggested. */
  after: string;
  /** Why, and where that comes from. A `CitationMark` can go at its end. */
  children?: ReactNode;
}

/**
 * One correction an assistant suggests: the change shown in place (`TextDiff`), the reason, and two
 * buttons to apply it or leave it. Once decided the text settles into how it now stands: what
 * lost shrinks out of the sentence and the marks fade.
 * Nothing is changed until the person decides; `status` is kept by
 * the app, so the text itself can be changed there when a suggestion is applied.
 */
export function Suggestion({ title, before, after, children, ...actions }: SuggestionProps) {
  const { status } = actions;

  // Nothing moves when the page opens on a suggestion that was decided before: only a decision
  // made here is shown as a movement.
  const decidedHere = useChangedSinceMount(status);

  // While it waits, the change is shown in place. Once decided, the text settles into how it now
  // stands: the new text when applied, the text as it was when dismissed.
  let settle: DiffSettle | undefined;
  let look;
  if (status === 'accepted') settle = 'after';
  if (status === 'dismissed') {
    settle = 'before';
    look = s.dismissedText;
  }

  return (
    <li className={s.item}>
      {title && <h3 className={s.title}>{title}</h3>}
      <TextDiff
        before={before}
        after={after}
        settle={settle}
        moving={decidedHere}
        className={look}
      />
      {children && <p className={s.reason}>{children}</p>}
      <SuggestionActions {...actions} moving={decidedHere} />
    </li>
  );
}
