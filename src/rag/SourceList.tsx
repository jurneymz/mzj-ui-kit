import type { ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Source.css';

export interface SourceListProps extends ComponentPropsWithoutRef<'ol'> {
  /** Accessible name of the list. Default: "Sources". */
  label?: string;
  /**
   * `list` (default): rows with a line under each, for inside an answer or a side panel.
   * `frame`: framed cards side by side, for a page of results.
   */
  variant?: 'list' | 'frame';
}

/**
 * Documents that were found, in the order they are numbered. Put `SourceCard`s inside.
 * The same cards work as rows under an answer and as framed cards on a page of their own.
 */
export function SourceList({ label, variant = 'list', className, ...rest }: SourceListProps) {
  const { rag } = useMessages();
  return (
    <ol className={cx(s.list[variant], className)} aria-label={label ?? rag.sources} {...rest} />
  );
}
