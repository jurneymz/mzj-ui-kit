import { useEffect, type RefObject } from 'react';

/** A place for the focus, when the app names one. */
export type FocusTarget = RefObject<HTMLElement | null>;

/**
 * Keeps a native <dialog> in step with `open`. Opened as a modal, so the browser supplies the
 * focus trap, Esc, the inert page behind it, and returning the focus to where it was.
 *
 * When what opened the dialog is gone by the time it closes (the row that was just deleted),
 * the browser has nowhere to return the focus to and drops it at the top of the page. It then
 * goes to `fallback`, if the app gave one.
 */
export function useModalDialog(
  ref: RefObject<HTMLDialogElement | null>,
  open: boolean,
  fallback?: FocusTarget,
) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open === dialog.open) return;
    if (open) {
      dialog.showModal();
      return;
    }
    dialog.close();
    // Nowhere to go back to: the focus is still on a button of the closed dialog (and falls
    // off it a moment later), or has already fallen to the top of the page.
    const focused = document.activeElement;
    const leftBehind = dialog.contains(focused);
    const dropped = focused === document.body;
    const nowhere = leftBehind || dropped;
    if (nowhere) fallback?.current?.focus();
  }, [ref, open, fallback]);
}
