import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import { cx } from '../theme/cx';
import * as s from './Dialog.css';

interface DialogContextValue {
  titleId: string;
  descriptionId: string;
  close: () => void;
}
const DialogContext = createContext<DialogContextValue | null>(null);
const useDialog = (part: string) => {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error(`<${part}> must be used inside <Dialog>`);
  return ctx;
};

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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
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
      className={cx(s.dialog, className)}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...rest}
    >
      <DialogContext.Provider value={{ titleId, descriptionId, close: onClose }}>
        <div className={s.body}>{children}</div>
      </DialogContext.Provider>
    </dialog>
  );
}

export function DialogTitle({ className, children, ...rest }: ComponentPropsWithoutRef<'h2'>) {
  const { titleId } = useDialog('DialogTitle');
  return (
    <h2 id={titleId} className={cx(s.title, className)} {...rest}>
      {children}
    </h2>
  );
}

export function DialogDescription({ className, ...rest }: ComponentPropsWithoutRef<'p'>) {
  const { descriptionId } = useDialog('DialogDescription');
  return <p id={descriptionId} className={cx(s.description, className)} {...rest} />;
}

/** Round close button pinned to the top-right corner. */
export function DialogClose({ label = 'Close' }: { label?: string }) {
  const { close } = useDialog('DialogClose');
  return <IconButton className={s.close} aria-label={label} onClick={close} icon={<CloseIcon />} />;
}
