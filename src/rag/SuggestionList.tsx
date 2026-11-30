import type { ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Suggestion.css';

export interface SuggestionListProps extends ComponentPropsWithoutRef<'ul'> {
  /** Accessible name of the list. Default: "Suggestions". */
  label?: string;
}

/** Corrections to go through one by one. Put `Suggestion`s inside. */
export function SuggestionList({ label, className, ...rest }: SuggestionListProps) {
  const { suggestion } = useMessages();
  return <ul className={cx(s.list, className)} aria-label={label ?? suggestion.list} {...rest} />;
}
