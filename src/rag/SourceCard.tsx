import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../theme/cx';
import { Score } from './Score';
import * as s from './Source.css';

export interface SourceCardProps extends Omit<ComponentPropsWithoutRef<'li'>, 'title'> {
  /** The number that `CitationMark`s in the text point to. */
  index?: number;
  /** Name of the document. */
  title: ReactNode;
  /** Where to open the document. With it, the title is a link. */
  href?: string;
  /** Where in the document, when it is from: "p. 12", "Article 3", "2025-04-01". */
  meta?: ReactNode;
  /** How well it matched, 0 to 1. Left out, no score is shown. */
  score?: number;
  /** This is the source that was just asked for (its mark was pressed). It is tinted. */
  selected?: boolean;
  /** The passage that was found. Wrap the matching words in `Highlight`. */
  children?: ReactNode;
}

/**
 * One document found by a search (RAG): its name, how well it matched, and the passage that was used.
 * Give it an `id` so a `CitationMark` can jump to it.
 */
export function SourceCard({
  index,
  title,
  href,
  meta,
  score,
  selected = false,
  children,
  className,
  ...rest
}: SourceCardProps) {
  let name = <span className={s.title}>{title}</span>;
  if (href) {
    name = (
      <a href={href} className={s.titleLink}>
        {title}
      </a>
    );
  }

  return (
    <li className={cx(s.card, className)} aria-current={selected || undefined} {...rest}>
      {index !== undefined && <span className={s.index}>{index}</span>}
      <div className={s.contents}>
        <div className={s.header}>
          {name}
          {score !== undefined && <Score value={score} />}
        </div>
        {children && <p className={s.passage}>{children}</p>}
        {meta && <p className={s.meta}>{meta}</p>}
      </div>
    </li>
  );
}
