import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Highlight.css';

// Nothing of its own: the props of a <mark>.
export interface HighlightProps extends ComponentPropsWithoutRef<'mark'> {}

/** The words in a passage that matched the search. A <mark>, so it is more than a colour. */
export function Highlight({ className, ...rest }: HighlightProps) {
  return <mark className={cx(s.root, className)} {...rest} />;
}
