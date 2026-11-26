import type { ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { DiffRun } from './DiffRun';
import { diffText } from './diffText';
import * as s from './TextDiff.css';

export interface TextDiffProps extends Omit<ComponentPropsWithoutRef<'p'>, 'children'> {
  /** The text as it was written. */
  before: string;
  /** The text as it is suggested. */
  after: string;
}

/**
 * A correction shown in place: what to take out is struck through, what to put in is underlined.
 * For a sentence or a paragraph. The two are told apart by the line through or under the text and
 * its weight, not by colour alone.
 */
export function TextDiff({ before, after, className, ...rest }: TextDiffProps) {
  const { lang } = useMessages();
  const pieces = diffText(before, after, lang);

  return (
    <p className={cx(s.root, className)} {...rest}>
      {pieces.map((piece, index) => (
        // The runs are worked out again as a whole whenever the text changes, so the position is a safe key.
        <DiffRun key={index} piece={piece} />
      ))}
    </p>
  );
}
