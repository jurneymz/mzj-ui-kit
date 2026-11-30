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
 * buttons to apply it or leave it. Nothing is changed until the person decides; `status` is kept by
 * the app, so the text itself can be changed there when a suggestion is applied.
 */
export function Suggestion({ title, before, after, children, ...actions }: SuggestionProps) {
  return (
    <li className={s.item}>
      {title && <h3 className={s.title}>{title}</h3>}
      <TextDiff before={before} after={after} />
      {children && <p className={s.reason}>{children}</p>}
      <SuggestionActions {...actions} />
    </li>
  );
}
