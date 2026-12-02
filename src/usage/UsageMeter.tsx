import { useId, type ReactNode } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './UsageMeter.css';

export interface UsageMeterProps {
  /** What is measured: "Tokens this month", "Storage". */
  label: ReactNode;
  /** How much is used. */
  used: number;
  /** How much there is. */
  limit: number;
  /** The unit after the numbers: "tokens", "GB". */
  unit?: ReactNode;
  /** One line more under the bar: "Input 9,200 · Output 3,200". */
  children?: ReactNode;
  className?: string;
}

/** From this share of the limit on, the meter says that the limit is close. */
const NEAR = 0.8;

type Level = 'within' | 'near' | 'over';

function levelOf(share: number): Level {
  if (share >= 1) return 'over';
  if (share >= NEAR) return 'near';
  return 'within';
}

/**
 * How much of a limit is used: tokens, requests, storage. The numbers, a bar, and the share in
 * words. Close to the limit and over it, the words say so; the colour of the bar only adds to that.
 * It shows what it is given: the numbers come from the backend.
 */
export function UsageMeter({ label, used, limit, unit, children, className }: UsageMeterProps) {
  const { lang, usage } = useMessages();
  const labelId = useId();
  const number = new Intl.NumberFormat(lang);

  const share = limit > 0 ? used / limit : 0;
  const percent = Math.round(share * 100);
  const level = levelOf(share);

  let note = usage.used(percent);
  if (level === 'near') note = usage.nearLimit(percent);
  if (level === 'over') note = usage.overLimit(percent);

  return (
    <div className={cx(s.root, className)}>
      <div className={s.header}>
        <span id={labelId} className={s.label}>
          {label}
        </span>
        <span className={s.numbers}>
          {number.format(used)} / {number.format(limit)} {unit}
        </span>
      </div>
      <div
        className={s.track}
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={used}
        aria-valuetext={note}
      >
        {/* A value worked out while running: the one place a style is set on the element. */}
        <div className={s.fill[level]} style={{ transform: `scaleX(${Math.min(share, 1)})` }} />
      </div>
      <p className={s.note[level]}>{note}</p>
      {children && <p className={s.detail}>{children}</p>}
    </div>
  );
}
