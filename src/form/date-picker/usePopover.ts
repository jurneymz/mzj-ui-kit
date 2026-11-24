import { useCallback, useRef, useState } from 'react';

/**
 * Open and closed state of a calendar popover, and the button that opens it.
 * Closing puts the focus back on the button, where the person was before.
 */
export function usePopover() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((wasOpen) => !wasOpen);
  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  return { buttonRef, open, toggle, close };
}
