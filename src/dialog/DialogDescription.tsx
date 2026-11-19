import { type ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Dialog.css';
import { useDialog } from './DialogContext';

export function DialogDescription({ className, ...rest }: ComponentPropsWithoutRef<'p'>) {
  const { descriptionId } = useDialog('DialogDescription');
  return <p id={descriptionId} className={cx(s.description, className)} {...rest} />;
}
