import { Badge, type BadgeProps } from '../badge/Badge';
import { useMessages } from '../locale/LocaleContext';
import { visuallyHidden } from '../theme/VisuallyHidden.css';
import * as s from './Card.css';
import { useVisibleCount } from './useVisibleCount';

export interface CardTag {
  label: string;
  /** The colour of a state ("Open"). Left out: grey. */
  tone?: BadgeProps['tone'];
}

export interface CardTagsProps {
  tags: CardTag[];
}

/**
 * The tags of a `Card`, on one line. Those that do not fit are counted in a "+2" at the end; their
 * names are in its `title`, and screen readers hear all of them.
 */
export function CardTags({ tags }: CardTagsProps) {
  const { card } = useMessages();
  const key = tags.map((tag) => tag.label).join('\n');
  const { ref, count } = useVisibleCount<HTMLDivElement>(key, tags.length);

  const shown = tags.slice(0, count);
  const hidden = tags.slice(count);
  const hiddenNames = hidden.map((tag) => tag.label).join(', ');

  return (
    <div ref={ref} className={s.tags}>
      {shown.map((tag) => (
        <Badge key={tag.label} tone={tag.tone}>
          {tag.label}
        </Badge>
      ))}
      {hidden.length > 0 && (
        <Badge title={hiddenNames}>
          <span aria-hidden="true">+{hidden.length}</span>
          <span className={visuallyHidden}>
            {card.moreTags(hidden.length)}: {hiddenNames}
          </span>
        </Badge>
      )}
    </div>
  );
}
