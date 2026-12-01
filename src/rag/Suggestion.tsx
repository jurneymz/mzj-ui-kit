import type { ReactNode } from 'react';
import * as s from './Suggestion.css';
import { SuggestionActions, type SuggestionActionsProps } from './SuggestionActions';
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
 * buttons to apply it or leave it. Once decided it shows the text as it stands, without the marks.
 * Nothing is changed until the person decides; `status` is kept by
 * the app, so the text itself can be changed there when a suggestion is applied.
 */
export function Suggestion({ title, before, after, children, ...actions }: SuggestionProps) {
  // While it waits, the change is shown in place. Once decided, the text reads as it now stands:
  // the new text when applied, the text as it was when dismissed. No marks of a change remain.
  let text = <TextDiff before={before} after={after} />;
  if (actions.status === 'accepted') text = <p className={s.settled.accepted}>{after}</p>;
  if (actions.status === 'dismissed') text = <p className={s.settled.dismissed}>{before}</p>;

  return (
    <li className={s.item}>
      {title && <h3 className={s.title}>{title}</h3>}
      {text}
      {children && <p className={s.reason}>{children}</p>}
      <SuggestionActions {...actions} />
    </li>
  );
}
