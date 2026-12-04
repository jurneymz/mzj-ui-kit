import { useMemo, type ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { DiffRun, type DiffSettle } from './DiffRun';
import { diffText } from './diffText';
import * as s from './TextDiff.css';

export interface TextDiffProps extends Omit<ComponentPropsWithoutRef<'p'>, 'children'> {
  /** The text as it was written. */
  before: string;
  /** The text as it is suggested. */
  after: string;
  /**
   * The change has been decided: the text settles into `after` (what was taken out leaves the
   * sentence, what was put in becomes plain text) or back into `before`. Left out: it is shown
   * as a change.
   */
  settle?: DiffSettle;
  /** Show the settling as a movement the eye can follow. Default: true. */
  moving?: boolean;
}

/**
 * A correction shown in place: what to take out is struck through, what to put in is underlined.
 * For a sentence or a paragraph. The two are told apart by the line through or under the text and
 * its weight, not by colour alone.
 */
export function TextDiff({
  before,
  after,
  settle,
  moving = true,
  className,
  ...rest
}: TextDiffProps) {
  const { lang } = useMessages();
  // Worked out again only when the texts change: the work grows with their lengths.
  const pieces = useMemo(() => diffText(before, after, lang), [before, after, lang]);

  return (
    <p className={cx(s.root, className)} {...rest}>
      {pieces.map((piece, index) => (
        // The runs are worked out again as a whole whenever the text changes, so the position is a safe key.
        <DiffRun key={index} piece={piece} settle={settle} moving={moving} />
      ))}
    </p>
  );
}
