import type { ElementType } from 'react';
import * as s from './Card.css';
import { useGridStep, useReportStep } from './useCardFit';
import { useFitStep } from './useFitStep';

export interface CardTitleProps {
  children: string;
  /** The heading level that fits the page: `h2` under an `h1`, `h3` under an `h2`. */
  headingLevel: 2 | 3 | 4;
  /** With it, the title is a link and the whole card can be pressed. */
  href?: string;
  /** The link component of your router, e.g. `linkAs={Link}` with Next.js. */
  linkAs: ElementType;
}

/** The last step of `titleText`. */
const SMALLEST = 1;

/**
 * The title of a `Card`: a heading, and a link when the card leads somewhere. A long title is set
 * smaller, then cut off; the whole of it stays in `title`, for a pointer that rests on it.
 */
export function CardTitle({ children, headingLevel, href, linkAs: Link }: CardTitleProps) {
  const Heading: ElementType = `h${headingLevel}`;
  // Shown at the size the grid uses; the grid is told what this title needs by itself.
  const gridStep = useGridStep('title');
  const { ref, step, own } = useFitStep<HTMLSpanElement>(children, SMALLEST, gridStep);
  useReportStep('title', own);
  const size = step === 0 ? s.titleText[0] : s.titleText[1];

  let text = <>{children}</>;
  if (href !== undefined) {
    text = (
      <Link className={s.link} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <Heading className={s.title} title={children}>
      <span ref={ref} className={size} data-cut="intended">
        {text}
      </span>
    </Heading>
  );
}
