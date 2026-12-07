import { useCallback, useEffect, useState, type AnimationEvent } from 'react';
import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { ToneIcon } from '../tone/ToneIcon';
import * as s from './Toast.css';
import type { ToastOptions, ToastPlacement } from './ToastContext';
import { cx } from '../theme/cx';
import { enter, leave } from '../theme/motion.css';
import { useArrivedLater } from '../theme/useArrivedLater';
import { usePrefersReducedMotion } from '../theme/usePrefersReducedMotion';

const ARRIVAL = { top: enter.drop, bottom: enter.rise };

export interface ToastItemProps extends ToastOptions {
  id: number;
  placement: ToastPlacement;
  onDismiss: (id: number) => void;
}

/** One toast. It closes itself after `duration`, or when its close button is pressed. */
export function ToastItem({
  id,
  placement,
  message,
  tone = 'success',
  duration = 6000,
  onDismiss,
}: ToastItemProps) {
  const messages = useMessages();

  const arrivedLater = useArrivedLater();
  // Closing fades it out first; the list drops it when that has ended. With reduced motion
  // there is nothing to wait for.
  const [leaving, setLeaving] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const close = useCallback(() => {
    if (reducedMotion) {
      onDismiss(id);
      return;
    }
    setLeaving(true);
  }, [reducedMotion, onDismiss, id]);

  useEffect(() => {
    if (duration === 0) return;
    const timer = setTimeout(close, duration);
    return () => clearTimeout(timer);
  }, [duration, close]);

  const handleEnd = (event: AnimationEvent<HTMLDivElement>) => {
    // Only the toast itself: movements of what is inside it come up here too.
    if (event.target !== event.currentTarget) return;
    if (leaving) onDismiss(id);
  };

  let movement;
  // It comes in from the edge it sits at: down from the top, up from the bottom.
  if (arrivedLater) movement = ARRIVAL[placement];
  if (leaving) movement = leave.fade;

  return (
    <div className={cx(s.toast[tone], movement)} onAnimationEnd={handleEnd}>
      <ToneIcon tone={tone} />
      <p className={s.message}>{message}</p>
      <IconButton
        variant="ghost"
        className={s.close}
        aria-label={messages.toast.close}
        icon={<CloseIcon />}
        onClick={close}
      />
    </div>
  );
}
