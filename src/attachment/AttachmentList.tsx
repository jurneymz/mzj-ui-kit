import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Attachment.css';

export interface AttachmentListProps extends ComponentPropsWithoutRef<'ul'> {
  /** What these files are, for screen readers: "Files attached to this message". */
  'aria-label': string;
}

/** A row of `Attachment`s that wraps: above the box of a `Composer`, or under a `Message`. */
export function AttachmentList({ className, ...rest }: AttachmentListProps) {
  return <ul className={cx(s.list, className)} {...rest} />;
}
