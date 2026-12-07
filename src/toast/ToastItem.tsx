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

/**
 * One toast. It closes itself after `duration`, or when its close button is pressed. While it is
 * pointed at or holds the focus it waits.
 */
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

  // The time to close itself does not run while the person points at the toast or has the
  // focus in it: they are reading it, or about to press its button. It starts again after.
  const [pointedAt, setPointedAt] = useState(false);
  const [focused, setFocused] = useState(false);
  const held = pointedAt || focused;
  const handlePointerEnter = () => setPointedAt(true);
  const handlePointerLeave = () => setPointedAt(false);
  const handleFocus = () => setFocused(true);
  const handleBlur = () => setFocused(false);

  useEffect(() => {
    if (duration === 0) return;
    if (held) return;
    const timer = setTimeout(close, duration);
    return () => clearTimeout(timer);
  }, [duration, held, close]);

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
    <div
      className={cx(s.toast[tone], movement)}
      onAnimationEnd={handleEnd}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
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
