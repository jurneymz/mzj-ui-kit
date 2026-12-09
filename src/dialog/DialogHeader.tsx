import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/theme/cx';
import * as s from './Dialog.css';

/** The top of a dialog: `DialogTitle`, and `DialogDescription` under it. */
export function DialogHeader({ className, ...rest }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx(s.header, className)} {...rest} />;
}
