import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Prose.css';

// Nothing of its own: the props of a <div>.
export interface ProseProps extends ComponentPropsWithoutRef<'div'> {}

/**
 * Styles ordinary HTML inside it the DADS way: headings, paragraphs, lists, links, tables, quotes and
 * inline code. Use it around text you did not write tag by tag: an answer turned from Markdown into
 * HTML, an article from a CMS.
 *
 * It does not turn Markdown into HTML itself. Do that in the app (react-markdown, marked, the server)
 * and put the result inside. For a block of code, use `CodeBlock`.
 */
export function Prose({ className, ...rest }: ProseProps) {
  return <div className={cx(s.root, className)} {...rest} />;
}
