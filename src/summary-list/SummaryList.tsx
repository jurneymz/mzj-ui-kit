import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './SummaryList.css';

export interface SummaryItem {
  label: ReactNode;
  value: ReactNode;
}

export interface SummaryListProps extends ComponentPropsWithoutRef<'dl'> {
  items: SummaryItem[];
}

/** Label and value pairs, read-only: what was entered, shown back before sending or after. */
export function SummaryList({ items, className, ...rest }: SummaryListProps) {
  return (
    <dl className={cx(s.root, className)} {...rest}>
      {items.map((item, index) => (
        // The list is fixed for one screen, so the position is a safe key.
        <div key={index} className={s.item}>
          <dt className={s.label}>{item.label}</dt>
          <dd className={s.value}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
