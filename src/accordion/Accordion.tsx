import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Accordion.css';

export type AccordionProps = ComponentPropsWithoutRef<'div'>;

/**
 * The DADS accordion: a list of headings, each opening to show what is under it. For questions
 * and answers, or settings in groups. Put `AccordionItem`s inside.
 * For a single line that hides a detail most people can skip, use `Disclosure`.
 */
export function Accordion({ className, ...rest }: AccordionProps) {
  return <div className={cx(s.root, className)} {...rest} />;
}
