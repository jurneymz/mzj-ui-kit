import {
  useEffect,
  useId,
  useMemo,
  useRef,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cx } from '../theme/cx';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import * as s from './Dialog.css';
import { DialogContext } from './DialogContext';

export interface DialogProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'open' | 'onClose'> {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Modal dialog built on the native <dialog> element, so the browser supplies the focus trap,
 * Escape to close, the inert page behind it, and returning focus to the trigger.
 */
export function Dialog({ open, onClose, className, children, ...rest }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const openedHere = useChangedSinceMount(open);
  // One object for as long as nothing in it changes, so the parts inside are not drawn again
  // every time the dialog is.
  const context = useMemo(
    () => ({ titleId, descriptionId, close: onClose }),
    [titleId, descriptionId, onClose],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      if (!el.open) el.showModal();
    }
    if (!open) {
      if (el.open) el.close();
    }
  }, [open]);

  // A click on the backdrop lands on the <dialog> element itself; a click inside lands on a child.
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    // Closing by keyboard is the browser's own Esc handling (onClose), so no key handler is needed here.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={cx(s.root, openedHere && s.opened, className)}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...rest}
    >
      <DialogContext.Provider value={context}>
        <div className={s.body}>{children}</div>
      </DialogContext.Provider>
    </dialog>
  );
}
