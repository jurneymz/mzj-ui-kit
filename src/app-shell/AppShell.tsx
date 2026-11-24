import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { MenuIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './AppShell.css';
import { NavDrawer } from './NavDrawer';

export interface AppShellProps {
  /** Name of the product, at the left of the header. A link to the start page works well. */
  title: ReactNode;
  /** Right side of the header: the account, sign out, help. */
  actions?: ReactNode;
  /** The navigation, usually a `NavList`. Left out, there is no sidebar and no menu button. */
  nav?: ReactNode;
  /** The page. Start it with an <h1>. */
  children: ReactNode;
  className?: string;
}

/**
 * The frame of an app screen: header on top, navigation at the side, the page in <main>.
 *
 * - On a narrow screen the navigation moves into a drawer, opened by a menu button in the header.
 * - The first Tab stop is a "Skip to main content" link, for keyboard and screen reader users.
 */
export function AppShell({ title, actions, nav, children, className }: AppShellProps) {
  const messages = useMessages();
  const main = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSkip = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    main.current?.focus();
  };
  const handleOpenMenu = () => setMenuOpen(true);
  const handleCloseMenu = () => setMenuOpen(false);

  return (
    <div className={cx(s.root, className)}>
      <a href="#main" className={s.skip} onClick={handleSkip}>
        {messages.appShell.skipToContent}
      </a>
      <header className={s.header}>
        {nav && (
          <IconButton
            variant="ghost"
            className={s.menuButton}
            aria-label={messages.appShell.openMenu}
            icon={<MenuIcon />}
            onClick={handleOpenMenu}
          />
        )}
        <div className={s.title}>{title}</div>
        {actions && <div className={s.actions}>{actions}</div>}
      </header>
      <div className={nav ? s.body.withNav : s.body.plain}>
        {nav && (
          <nav className={s.sidebar} aria-label={messages.appShell.navigation}>
            {nav}
          </nav>
        )}
        <main ref={main} id="main" tabIndex={-1} className={s.main}>
          {children}
        </main>
      </div>
      {nav && (
        <NavDrawer open={menuOpen} onClose={handleCloseMenu}>
          {nav}
        </NavDrawer>
      )}
    </div>
  );
}
