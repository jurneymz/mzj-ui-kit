import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import { FindingNumber } from './FindingNumber';
import * as s from './Review.css';
import type { FindingSeverity } from './severity';

export interface FindingMarkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  /** The number of the finding, as on its `Finding`. */
  index: number;
  severity: FindingSeverity;
  /** Where the finding is: "#finding-3" for a `Finding` with that id. */
  href: string;
  /** The words of the document the finding is about. */
  children: ReactNode;
}

/**
 * Marks the words of a document that a finding is about: its number before them and a line
 * under them. It is a link to the finding. Screen readers hear "Finding 3, Required" and then
 * the words.
 */
export function FindingMark({
  index,
  severity,
  href,
  children,
  className,
  ...rest
}: FindingMarkProps) {
  const { review } = useMessages();

  return (
    <a href={href} className={cx(s.mark[severity], className)} {...rest}>
      <FindingNumber index={index} severity={severity} className={s.markNumber} />
      <VisuallyHidden>
        {review.finding(index)}, {review[severity]}:{' '}
      </VisuallyHidden>
      {children}
    </a>
  );
}
