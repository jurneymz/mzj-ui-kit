import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useArrivedLater } from '../theme/useArrivedLater';
import * as s from './Message.css';

export interface MessageProps extends Omit<ComponentPropsWithoutRef<'li'>, 'children'> {
  /**
   * `own`: mine, at the right, in the palest key colour.
   * `other`: someone else's, at the left, grey.
   * `plain`: full width with no bubble, for the long answers of an assistant.
   */
  variant?: 'own' | 'other' | 'plain';
  /** Who wrote it. Shown above the message, and read first by screen readers. */
  author: ReactNode;
  /** An `Avatar`, shown before the message. */
  avatar?: ReactNode;
  /** When it was sent, as text: "14:32". */
  time?: ReactNode;
  /** The message. Line breaks in plain text are kept. */
  children: ReactNode;
  /** The files that came with it: an `AttachmentList`, under the message. */
  attachments?: ReactNode;
  /** Under the message: buttons (copy, retry) or a state (`Badge`, an error). */
  footer?: ReactNode;
}

/** One message of a `MessageList`. */
export function Message({
  variant = 'other',
  author,
  avatar,
  time,
  children,
  attachments,
  footer,
  className,
  ...rest
}: MessageProps) {
  // A message added to a conversation comes up into it. Those already there when it opens do not.
  const arrivedLater = useArrivedLater();

  return (
    <li className={cx(s.message[variant], arrivedLater && enter.rise, className)} {...rest}>
      {avatar}
      <div className={s.content}>
        <p className={s.meta}>
          <span className={s.author}>{author}</span>
          {time && <span>{time}</span>}
        </p>
        <div className={s.body[variant]}>{children}</div>
        {attachments}
        {footer && <div className={s.footer}>{footer}</div>}
      </div>
    </li>
  );
}
