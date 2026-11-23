import type { ReactNode } from 'react';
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
  /** More to check before deciding, e.g. a `SummaryList` of what will be sent. */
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
}: ConfirmDialogProps) {
  const messages = useMessages();

  return (
    <Dialog open={open} onClose={onCancel}>
      <div className={s.header}>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </div>
      {children && <div className={s.content}>{children}</div>}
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
