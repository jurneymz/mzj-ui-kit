import type { ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './CitationMark.css';

export interface CitationMarkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  /** The number of the source, as on its `SourceCard`. */
  index: number;
  /** Where the source is: "#source-1" for a `SourceCard` with that id, or the document itself. */
  href: string;
}

/**
 * A numbered link after a sentence that points to the source it comes from: [1].
 * It looks like any other link in the text, as a reference number does in a printed document.
 * Screen readers hear "Source 1".
 */
export function CitationMark({ index, href, className, ...rest }: CitationMarkProps) {
  const { rag } = useMessages();
  return (
    <a href={href} className={cx(s.root, className)} aria-label={rag.source(index)} {...rest}>
      [{index}]
    </a>
  );
}
