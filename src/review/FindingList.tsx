import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Badge } from '../badge/Badge';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Review.css';
import { severityTone, type FindingSeverity } from './severity';

export interface FindingListProps extends ComponentPropsWithoutRef<'section'> {
  /** The severity the findings of this list share. It is the heading of the list. */
  severity: FindingSeverity;
  /** What that severity means here, after the heading: "Deal with these before you confirm." */
  note?: ReactNode;
  /** The level of the heading. Default: 3. */
  headingLevel?: 2 | 3 | 4;
  /** `Finding`s. */
  children: ReactNode;
}

/** The findings of one severity under a heading: first what must be dealt with, then what is advised. */
export function FindingList({
  severity,
  note,
  headingLevel = 3,
  children,
  className,
  ...rest
}: FindingListProps) {
  const { review } = useMessages();
  const Heading = `h${headingLevel}` as const;

  return (
    <section className={cx(s.group, className)} {...rest}>
      <Heading className={s.groupHeading}>
        <Badge tone={severityTone[severity]}>{review[severity]}</Badge>
        {note && <span className={s.groupNote}>{note}</span>}
      </Heading>
      <ul className={s.list}>{children}</ul>
    </section>
  );
}
