import { useEffect } from 'react';
import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { ToneIcon } from '../tone/ToneIcon';
import * as s from './Toast.css';
import type { ToastOptions } from './ToastContext';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useArrivedLater } from '../theme/useArrivedLater';

export interface ToastItemProps extends ToastOptions {
  id: number;
  onDismiss: (id: number) => void;
}

/** One toast. It closes itself after `duration`, or when its close button is pressed. */
export function ToastItem({
  id,
  message,
  tone = 'success',
  duration = 6000,
  onDismiss,
}: ToastItemProps) {
  const messages = useMessages();

  useEffect(() => {
    if (duration === 0) return;
    const timer = setTimeout(() => onDismiss(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  const handleClose = () => onDismiss(id);
  const arrivedLater = useArrivedLater();

  return (
    <div className={cx(s.toast[tone], arrivedLater && enter.rise)}>
      <ToneIcon tone={tone} />
      <p className={s.message}>{message}</p>
      <IconButton
        variant="ghost"
        className={s.close}
        aria-label={messages.toast.close}
        icon={<CloseIcon />}
        onClick={handleClose}
      />
    </div>
  );
}
