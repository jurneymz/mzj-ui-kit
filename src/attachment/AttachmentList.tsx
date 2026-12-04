import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import { EntranceScope } from '../theme/EntranceScope';
import * as s from './Attachment.css';

export interface AttachmentListProps extends ComponentPropsWithoutRef<'ul'> {
  /** What these files are, for screen readers: "Files attached to this message". */
  'aria-label': string;
}

/** A row of `Attachment`s that wraps: above the box of a `Composer`, or under a `Message`. */
export function AttachmentList({ className, children, ...rest }: AttachmentListProps) {
  return (
    <ul className={cx(s.list, className)} {...rest}>
      {/* The files that are there when the list opens do not move in; those added later do. */}
      <EntranceScope>{children}</EntranceScope>
    </ul>
  );
}
