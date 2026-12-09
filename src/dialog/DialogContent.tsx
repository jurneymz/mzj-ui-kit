import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/theme/cx';
import * as s from './Dialog.css';

/** The middle of a dialog: fields or a summary, one under the other with room between. */
export function DialogContent({ className, ...rest }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx(s.content, className)} {...rest} />;
}
