import { useEffect, type RefObject } from 'react';

/**
 * Keeps a native <dialog> in step with `open`. Opened as a modal, so the browser supplies the
 * focus trap, Esc, the inert page behind it, and returning the focus to where it was.
 */
export function useModalDialog(ref: RefObject<HTMLDialogElement | null>, open: boolean) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open === dialog.open) return;
    if (open) dialog.showModal();
    else dialog.close();
  }, [ref, open]);
}
