import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import * as s from './AppShell.css';

export interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * The navigation of `AppShell` on a narrow screen: a panel that slides over the page from the left.
 * It is a native <dialog>, so the browser keeps focus inside, closes it with Esc and returns focus
 * to the menu button. Choosing a link closes it.
 */
export function NavDrawer({ open, onClose, children }: NavDrawerProps) {
  const messages = useMessages();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    const onBackdrop = target === event.currentTarget;
    const onLink = target.closest('a') !== null;
    if (onBackdrop || onLink) onClose();
  };

  return (
    // Closing by keyboard is the browser's own Esc handling (onClose), so no key handler is needed here.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={s.drawer}
      aria-label={messages.appShell.navigation}
      onClose={onClose}
      onClick={handleClick}
    >
      <div className={s.drawerBody}>
        <IconButton
          variant="ghost"
          className={s.drawerClose}
          aria-label={messages.appShell.closeMenu}
          icon={<CloseIcon />}
          onClick={onClose}
        />
        <nav aria-label={messages.appShell.navigation}>{children}</nav>
      </div>
    </dialog>
  );
}
