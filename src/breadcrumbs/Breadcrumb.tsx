import type { ElementType, ReactNode } from 'react';
import { ArrowRightIcon } from '../icons';
import { link } from '../theme/link.css';
import * as s from './Breadcrumbs.css';

export interface BreadcrumbItem {
  label: ReactNode;
  /** Where it goes. The last item is the current page and needs none. */
  href?: string;
}

export interface BreadcrumbProps {
  item: BreadcrumbItem;
  current: boolean;
  linkAs: ElementType;
}

/** One page of `Breadcrumbs`: a link and an arrow, or the current page as text. */
export function Breadcrumb({ item, current, linkAs: Link }: BreadcrumbProps) {
  if (current) {
    return (
      <li className={s.item} aria-current="page">
        {item.label}
      </li>
    );
  }

  return (
    <li className={s.item}>
      <Link className={link} href={item.href}>
        {item.label}
      </Link>
      <ArrowRightIcon size={12} className={s.arrow} />
    </li>
  );
}
