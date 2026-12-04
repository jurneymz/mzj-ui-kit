import { type ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { AttentionFillIcon, CloseIcon, CompleteFillIcon, UpdateIcon } from '../icons';
import { formatBytes } from './fileName';
import * as s from './FileUpload.css';
import type { UploadItem, UploadStatus } from './types';
import { fileListLabelsOf, type FileListLabels } from './fileListLabels';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useArrivedLater } from '../theme/useArrivedLater';

export interface FileItemProps<R = unknown> {
  item: UploadItem<R>;
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  labels?: Partial<FileListLabels>;
}

/** Icon in front of the state text. Only the two end states have one, so they are not told apart by colour alone. */
const stateIcon: Record<UploadStatus, ReactNode> = {
  queued: null,
  uploading: null,
  done: <CompleteFillIcon size={16} />,
  error: <AttentionFillIcon size={16} />,
};

/** The state of a file as words: "Waiting", "Uploading 40%", "Uploaded", "Failed: reason". */
function stateText(item: UploadItem, percent: number, text: FileListLabels): string {
  switch (item.status) {
    case 'queued':
      return text.queued;
    case 'uploading':
      return text.uploading(percent);
    case 'done':
      return text.done;
    case 'error':
      if (item.error) return `${text.error}: ${item.error}`;
      return text.error;
  }
}

/** One file: name, size, state in words, progress, and remove / retry buttons. */
export function FileItem<R>({ item, onRemove, onRetry, labels }: FileItemProps<R>) {
  const messages = useMessages();
  const text = { ...fileListLabelsOf(messages), ...labels };
  const percent = Math.round(item.progress * 100);

  const handleRetry = () => {
    if (onRetry) onRetry(item.id);
  };
  const handleRemove = () => {
    if (onRemove) onRemove(item.id);
  };

  const arrivedLater = useArrivedLater();

  return (
    <li className={cx(s.item, arrivedLater && enter.fade)}>
      <div className={s.info}>
        <p className={s.name}>{item.name}</p>
        <p className={s.meta}>
          <span>{formatBytes(item.file.size)}</span>
          <span className={s.state[item.status]}>
            {stateIcon[item.status]}
            {stateText(item, percent, text)}
          </span>
        </p>
      </div>
      <div className={s.actions}>
        {item.status === 'error' && onRetry && (
          <IconButton
            variant="ghost"
            icon={<UpdateIcon />}
            aria-label={text.retry(item.name)}
            onClick={handleRetry}
          />
        )}
        {onRemove && (
          <IconButton
            variant="ghost"
            icon={<CloseIcon />}
            aria-label={text.remove(item.name)}
            onClick={handleRemove}
          />
        )}
      </div>
      {item.status === 'uploading' && (
        <div
          className={s.track}
          role="progressbar"
          aria-label={text.progress(item.name)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className={s.fill} style={{ transform: `scaleX(${item.progress})` }} />
        </div>
      )}
    </li>
  );
}
