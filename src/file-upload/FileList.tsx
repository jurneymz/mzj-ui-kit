import { type ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './FileUpload.css';
import type { UploadItem } from './types';
import { FileItem } from './FileItem';
import { FileListLabels } from './fileListLabels';

export interface FileListProps<R = unknown> extends Omit<
  ComponentPropsWithoutRef<'ul'>,
  'children'
> {
  items: UploadItem<R>[];
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  labels?: Partial<FileListLabels>;
}

/** The files, in the order they were added. Renders nothing when empty. */
export function FileList<R>({
  items,
  onRemove,
  onRetry,
  labels,
  className,
  ...rest
}: FileListProps<R>) {
  if (!items.length) return null;
  return (
    <ul className={cx(s.list, className)} {...rest}>
      {items.map((item) => (
        <FileItem key={item.id} item={item} onRemove={onRemove} onRetry={onRetry} labels={labels} />
      ))}
    </ul>
  );
}
