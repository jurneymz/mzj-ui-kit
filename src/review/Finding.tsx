import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Badge } from '../badge/Badge';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import { FindingNumber } from './FindingNumber';
import * as s from './Review.css';
import { severityTone, type FindingSeverity } from './severity';

export interface FindingProps extends Omit<ComponentPropsWithoutRef<'li'>, 'title'> {
  /** Its number, the same as on its `FindingMark` in the text. */
  index: number;
  severity: FindingSeverity;
  /** What is wrong, in a sentence. */
  title: ReactNode;
  /** The part of the document it is about: "7 Risks and benefits". */
  where?: ReactNode;
  /** What it rests on, in a word: "Guideline", "Rule". */
  basis?: ReactNode;
  /** Under the title: the reason, the source, the buttons to deal with it. */
  children?: ReactNode;
}

/**
 * One thing a review found in a document. Put it in a `FindingList`. Give it an `id`
 * ("finding-1") and its `FindingMark` in the text can jump to it.
 */
export function Finding({
  index,
  severity,
  title,
  where,
  basis,
  children,
  className,
  ...rest
}: FindingProps) {
  const { review } = useMessages();

  return (
    <li className={cx(s.finding, className)} {...rest}>
      <div className={s.findingHead}>
        <FindingNumber index={index} severity={severity} />
        <VisuallyHidden>{review.finding(index)}</VisuallyHidden>
        <Badge tone={severityTone[severity]}>{review[severity]}</Badge>
        {where && <span className={s.where}>{where}</span>}
        {basis && <span className={s.basis}>{basis}</span>}
      </div>
      <p className={s.findingTitle}>{title}</p>
      {children && <div className={s.findingBody}>{children}</div>}
    </li>
  );
}
