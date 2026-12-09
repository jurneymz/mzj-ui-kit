import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/theme/cx';
import * as s from './Dialog.css';

/** The bottom of a dialog: its buttons at the right, the main one last. */
export function DialogActions({ className, ...rest }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cx(s.actions, className)} {...rest} />;
}
