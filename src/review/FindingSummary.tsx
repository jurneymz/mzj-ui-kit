import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './Review.css';

export interface FindingSummaryProps extends ComponentPropsWithoutRef<'dl'> {
  /** How many findings must be dealt with. */
  required: number;
  /** How many are advised. */
  recommended: number;
  /** One more count of your own, after the two: its name... */
  otherLabel?: ReactNode;
  /** ...and its number. */
  other?: number;
}

/** How many findings there are of each severity, above the lists: "Required 2  Recommended 3". */
export function FindingSummary({
  required,
  recommended,
  otherLabel,
  other,
  className,
  ...rest
}: FindingSummaryProps) {
  const { review } = useMessages();

  return (
    <dl className={cx(s.summary, className)} {...rest}>
      <div className={s.count}>
        <dt className={s.countLabel}>{review.required}</dt>
        <dd className={s.countNumber.required}>{required}</dd>
      </div>
      <div className={s.count}>
        <dt className={s.countLabel}>{review.recommended}</dt>
        <dd className={s.countNumber.recommended}>{recommended}</dd>
      </div>
      {other !== undefined && (
        <div className={s.count}>
          <dt className={s.countLabel}>{otherLabel}</dt>
          <dd className={s.countNumber.plain}>{other}</dd>
        </div>
      )}
    </dl>
  );
}
