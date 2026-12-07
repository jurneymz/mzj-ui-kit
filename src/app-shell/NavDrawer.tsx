import { useRef, type MouseEvent, type ReactNode } from 'react';
import { CloseIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { useBackdropPress } from '../hooks/useBackdropPress';
import { useModalDialog } from '../hooks/useModalDialog';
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

  useModalDialog(ref, open);

  // A press beside the drawer closes it; so does following a link inside it.
  const backdrop = useBackdropPress(onClose);
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    backdrop.onClick(event);
    const target = event.target as HTMLElement;
    const onLink = target.closest('a') !== null;
    if (onLink) onClose();
  };

  return (
    // Closing by keyboard is the browser's own Esc handling (onClose), so no key handler is needed here.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={s.drawer}
      aria-label={messages.appShell.navigation}
      onClose={onClose}
      onMouseDown={backdrop.onMouseDown}
      onClick={handleClick}
    >
      <div className={s.drawerTop}>
        <MenuButton icon={<CloseIcon />} onClick={onClose}>
          {messages.appShell.closeMenu}
        </MenuButton>
      </div>
      {/* Only while it is open: the same navigation is in the sidebar too, and a closed copy
          here would put every link, id and ref of it in the page twice. */}
      {open && <nav aria-label={messages.appShell.navigation}>{children}</nav>}
    </dialog>
  );
}
