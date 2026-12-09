import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/theme/cx';
import * as s from './Stack.css';

export interface StackProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * The room between the things, in px. 16 (default): the fields of a form. 24: the parts of a
   * page (a heading, a table, a banner). 8: things that belong together. 32: sections.
   */
  gap?: 8 | 16 | 24 | 32;
}

/**
 * Puts things one under the other with room between them. The parts of the kit have no space
 * around themselves, so that they fit anywhere; this is what sets them apart on a page.
 */
export function Stack({ gap = 16, className, ...rest }: StackProps) {
  return <div className={cx(s.gap[gap], className)} {...rest} />;
}
