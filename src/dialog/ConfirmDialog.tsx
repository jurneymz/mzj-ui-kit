import type { KeyboardEvent, ReactNode } from 'react';
import { isComposing } from '../hooks/composing';
import type { FocusTarget } from '../hooks/useModalDialog';
import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import { Dialog } from './Dialog';
import * as s from './ConfirmDialog.css';
import { DialogDescription } from './DialogDescription';
import { DialogTitle } from './DialogTitle';

export interface ConfirmDialogProps {
  open: boolean;
  /** The question, e.g. "Send this message?". */
  title: ReactNode;
  /** One sentence under the title. */
  description?: ReactNode;
  /**
   * More to check before deciding, e.g. a `SummaryList` of what will be sent, or a field to fill
   * in. Enter in a text box there presses the main button.
   */
  children?: ReactNode;
  /** Text of the main button. Say what it does: "Send", "Delete". Default: "OK". */
  confirmLabel?: ReactNode;
  /** Default: "Cancel". */
  cancelLabel?: ReactNode;
  /** Shows the main button as working and blocks a second press. */
  busy?: boolean;
  onConfirm: () => void;
  /** Also called for Esc and a click outside. */
  onCancel: () => void;
  /**
   * Where the focus goes after the dialog when what opened it is gone: after "Delete", the row
   * and its button no longer exist. A ref to the list the row was in, for example.
   */
  focusAfterClose?: FocusTarget;
}

/**
 * Asks before something that cannot be taken back: sending, deleting, paying.
 * Cancel comes first and the main action last, so the main action is at the edge on every screen size.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  children,
  confirmLabel,
  cancelLabel,
  busy = false,
  onConfirm,
  onCancel,
  focusAfterClose,
}: ConfirmDialogProps) {
  const messages = useMessages();

  // Enter in a text box of the dialog (a new name, a reason) presses the main button, as Enter
  // in a form sends the form. It is not a <form>: the dialog may sit inside one.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter') return;
    if (!(event.target instanceof HTMLInputElement)) return;
    if (isComposing(event)) return;
    event.preventDefault();
    if (!busy) onConfirm();
  };

  return (
    <Dialog open={open} onClose={onCancel} focusAfterClose={focusAfterClose}>
      <div className={s.header}>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </div>
      {children && (
        // The key is for the text boxes inside; the div itself takes no focus.
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div className={s.content} onKeyDown={handleKeyDown}>
          {children}
        </div>
      )}
      <div className={s.actions}>
        <Button variant="text" onClick={onCancel}>
          {cancelLabel ?? messages.confirmDialog.cancel}
        </Button>
        <Button busy={busy} onClick={onConfirm}>
          {confirmLabel ?? messages.confirmDialog.confirm}
        </Button>
      </div>
    </Dialog>
  );
}
