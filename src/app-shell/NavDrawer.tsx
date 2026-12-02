import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import * as s from './AppShell.css';
import { MenuButton } from './MenuButton';

export interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * The navigation of `AppShell` on a narrow screen: a panel that slides over the page from the right,
 * the side of the menu button (the DADS drawer).
 * It is a native <dialog>, so the browser keeps focus inside, closes it with Esc and returns focus
 * to the menu button. Choosing a link closes it.
 */
export function NavDrawer({ open, onClose, children }: NavDrawerProps) {
  const messages = useMessages();
  const ref = useRef<HTMLDialogElement>(null);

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

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    const onBackdrop = target === event.currentTarget;
    const onLink = target.closest('a') !== null;
    // A press beside the drawer closes it; so does following a link inside it.
    if (onBackdrop) onClose();
    else if (onLink) onClose();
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
      <div className={s.drawerTop}>
        <MenuButton icon={<CloseIcon />} onClick={onClose}>
          {messages.appShell.closeMenu}
        </MenuButton>
      </div>
      <nav aria-label={messages.appShell.navigation}>{children}</nav>
    </dialog>
  );
}
