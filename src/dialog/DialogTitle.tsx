import { type ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Dialog.css';
import { useDialog } from './DialogContext';

export function DialogTitle({ className, children, ...rest }: ComponentPropsWithoutRef<'h2'>) {
  const { titleId } = useDialog('DialogTitle');
  return (
    <h2 id={titleId} className={cx(s.title, className)} {...rest}>
      {children}
    </h2>
  );
}
