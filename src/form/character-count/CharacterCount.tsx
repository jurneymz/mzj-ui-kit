import { useMessages } from '../../locale/LocaleContext';
import { cx } from '../../theme/cx';
import { visuallyHidden } from '../../theme/VisuallyHidden.css';
import * as s from './CharacterCount.css';

export interface CharacterCountProps {
  /** How many characters there are now: `text.length`. */
  count: number;
  /** How many are allowed. */
  max: number;
  className?: string;
}

/**
 * Screen readers are told how many remain from the last tenth of the room on, and from 20 left at
 * the latest.
 */
const WARN_AT = 20;

/**
 * "120 / 500" under a text box. It only counts: the box still takes more text, so nothing typed or
 * pasted is lost, and the form says no when it is sent too long.
 * Screen readers hear nothing while there is room, then how many are left, then how many too many.
 */
export function CharacterCount({ count, max, className }: CharacterCountProps) {
  const { characterCount } = useMessages();
  const left = max - count;

  let tone = s.root.within;
  let spoken = '';
  const warnAt = Math.min(WARN_AT, Math.ceil(max / 10));

  if (left <= warnAt) spoken = characterCount.left(left);
  if (left < 0) {
    tone = s.root.over;
    spoken = characterCount.over(-left);
  }

  return (
    <p className={cx(tone, className)}>
      <span aria-hidden="true">
        {count} / {max}
      </span>
      <span className={visuallyHidden} role="status">
        {spoken}
      </span>
    </p>
  );
}
