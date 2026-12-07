import { useId, useMemo, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../theme/cx';
import { useBackdropPress } from '../hooks/useBackdropPress';
import { useModalDialog, type FocusTarget } from '../hooks/useModalDialog';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import * as s from './Dialog.css';
import { DialogContext } from './DialogContext';

export interface DialogProps extends Omit<ComponentPropsWithoutRef<'dialog'>, 'open' | 'onClose'> {
  open: boolean;
  onClose: () => void;
  /**
   * Where the focus goes when the dialog closes and what opened it is no longer there (the row
   * that was deleted from it): a ref to a list, a heading, a button. Left out, the browser
   * returns the focus to what opened the dialog, which is right in every other case.
   */
  focusAfterClose?: FocusTarget;
  children: ReactNode;
}

/**
 * Modal dialog built on the native <dialog> element, so the browser supplies the focus trap,
 * Escape to close, the inert page behind it, and returning focus to the trigger.
 */
export function Dialog({
  open,
  onClose,
  focusAfterClose,
  className,
  children,
  ...rest
}: DialogProps) {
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

  useModalDialog(ref, open, focusAfterClose);

  // A press on the dimmed page behind the dialog closes it.
  const backdrop = useBackdropPress(onClose);

  return (
    // Closing by keyboard is the browser's own Esc handling (onClose), so no key handler is needed here.
    <dialog
      ref={ref}
      className={cx(s.root, openedHere && s.opened, className)}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      {...backdrop}
      {...rest}
    >
      <DialogContext.Provider value={context}>
        <div className={s.body}>{children}</div>
      </DialogContext.Provider>
    </dialog>
  );
}
