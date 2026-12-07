import { useContext, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './Card.css';
import { CardDescription } from './CardDescription';
import { CardOrientationContext } from './CardOrientationContext';
import { CardTags, type CardTag } from './CardTags';
import { CardTitle } from './CardTitle';

export interface CardProps extends Omit<ComponentPropsWithoutRef<'li'>, 'title' | 'children'> {
  title: string;
  /** Where the card leads. The title becomes a link and the whole card can be pressed. */
  href?: string;
  /** The link component of your router, e.g. `linkAs={Link}` with Next.js. Default: a plain <a>. */
  linkAs?: ElementType;
  /** A picture: `<img src="..." alt="" />`. It is cropped to a golden rectangle (1.618 : 1). */
  thumbnail?: ReactNode;
  /** A sentence or two under the title. */
  description?: string;
  /**
   * At the bottom, on one line. A name, or a name with a `tone`: `['Guide', { label: 'Open', tone:
   * 'info' }]`. Those that do not fit are counted in a "+2" at the end.
   */
  tags?: (string | CardTag)[];
  /** The heading level of the title. Default: 3. */
  headingLevel?: 2 | 3 | 4;
}

function toCardTag(tag: string | CardTag): CardTag {
  if (typeof tag === 'string') return { label: tag };
  return tag;
}

/**
 * A thumbnail, a title, a description and tags, for a set of things to choose from. Put it in a
 * `CardGrid`.
 *
 * The cards of a row are the same height, whatever they say: the title shows up to two lines and
 * the description up to three, then they end in an ellipsis, and the tags keep to one line, with
 * a count of the rest. So write for the room there is; the page the card leads to has the whole
 * text.
 * Its four parts are four props, not children: a card has these places and no others.
 */
export function Card({
  title,
  href,
  linkAs = 'a',
  thumbnail,
  description = '',
  tags = [],
  headingLevel = 3,
  className,
  ...rest
}: CardProps) {
  // The grid decides whether its cards stand or lie.
  const orientation = useContext(CardOrientationContext);

  return (
    <li className={cx(s.card, className)} {...rest}>
      <div className={s.layout[orientation]}>
        {thumbnail && <div className={s.thumbnail}>{thumbnail}</div>}
        <div className={s.body}>
          <div className={s.text}>
            <CardTitle headingLevel={headingLevel} href={href} linkAs={linkAs}>
              {title}
            </CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <CardTags tags={tags.map(toCardTag)} />
        </div>
      </div>
    </li>
  );
}
