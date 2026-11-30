import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { Breadcrumb, type BreadcrumbItem } from './Breadcrumb';
import * as s from './Breadcrumbs.css';

export interface BreadcrumbsProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'children'> {
  /** From the top of the site down to this page. The last one is the current page. */
  items: BreadcrumbItem[];
  /** The link component of your router, e.g. `linkAs={Link}` with Next.js. Default: a plain <a>. */
  linkAs?: ElementType;
}

/**
 * Where this page is in the site: the pages above it as links, then the page itself.
 * Put it above the title of the page. Leave it out on a screen with only one level.
 */
export function Breadcrumbs({ items, linkAs = 'a', ...rest }: BreadcrumbsProps) {
  const { breadcrumbs } = useMessages();
  const last = items.length - 1;

  return (
    <nav aria-label={breadcrumbs.label} {...rest}>
      <ol className={s.list}>
        {items.map((item, index) => (
          <Breadcrumb key={index} item={item} current={index === last} linkAs={linkAs} />
        ))}
      </ol>
    </nav>
  );
}
