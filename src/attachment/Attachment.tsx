import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { IconButton } from '../button/IconButton';
import { formatBytes } from '../file-upload/fileName';
import { fileListLabelsOf } from '../file-upload/fileListLabels';
import { AttentionFillIcon, CloseIcon, DocumentsIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { Spinner } from '../spinner/Spinner';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useArrivedLater } from '../theme/useArrivedLater';
import * as s from './Attachment.css';

export interface AttachmentProps extends Omit<ComponentPropsWithoutRef<'li'>, 'children'> {
  /** The name of the file. */
  name: string;
  /** Its size in bytes. Shown as "1.2 MB". */
  size?: number;
  /**
   * `ready` (default): the file is there.
   * `uploading`: it is on its way; with `progress` the percentage shows.
   * `error`: it did not arrive; `error` says why.
   */
  status?: 'ready' | 'uploading' | 'error';
  /** How much has been sent, 0 to 1, while `uploading`. */
  progress?: number;
  /** Why it failed, in words. */
  error?: string;
  /** Where the file opens or downloads from. The name becomes a link: for a message already sent. */
  href?: string;
  /** The link component of your router. Default: a plain <a>. */
  linkAs?: ElementType;
  /** Takes the file away. With it, a button shows: for a message still being written. */
  onRemove?: () => void;
}

/**
 * A file that goes with a message: a small box with its name, its size and its state.
 * In the `Composer` it has a button to take it away; in a `Message` its name is a link.
 * Put several in an `AttachmentList`.
 */
export function Attachment({
  name,
  size,
  status = 'ready',
  progress = 0,
  error,
  href,
  linkAs: Link = 'a',
  onRemove,
  className,
  ...rest
}: AttachmentProps) {
  const text = fileListLabelsOf(useMessages());

  let title = <span className={s.name}>{name}</span>;
  if (href !== undefined) {
    title = (
      <Link className={s.link} href={href}>
        {name}
      </Link>
    );
  }

  let mark = <DocumentsIcon size={24} className={s.icon} />;
  let detail = '';
  if (size !== undefined) detail = formatBytes(size);
  if (status === 'uploading') {
    mark = <Spinner size="md" label={text.progress(name)} className={s.icon} />;
    detail = text.uploading(Math.round(progress * 100));
  }
  if (status === 'error') {
    mark = <AttentionFillIcon size={24} className={s.icon} />;
    detail = text.error;
    if (error) detail = `${text.error}: ${error}`;
  }

  // A file added to the list appears in it. Those already there when it opens do not move.
  const arrivedLater = useArrivedLater();

  return (
    <li className={cx(s.root[status], arrivedLater && enter.fade, className)} {...rest}>
      {mark}
      <div className={s.words}>
        {title}
        {detail !== '' && <span className={s.detail}>{detail}</span>}
      </div>
      {onRemove && (
        <IconButton
          variant="ghost"
          icon={<CloseIcon />}
          aria-label={text.remove(name)}
          onClick={onRemove}
        />
      )}
    </li>
  );
}
