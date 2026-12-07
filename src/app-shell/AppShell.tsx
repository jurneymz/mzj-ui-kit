import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { MenuIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import * as s from './AppShell.css';
import { MenuButton } from './MenuButton';
import { NavDrawer } from './NavDrawer';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { narrowScreen } from '../theme/focus.css';

export interface AppShellProps {
  /** Name of the product, at the left of the header. A link to the start page works well. */
  title: ReactNode;
  /**
   * Right side of the header: the account, sign out, help.
   * The header is a band in the key colour, so use `<Button variant="text">` and ghost `IconButton`s
   * here: they turn white on it by themselves. Solid and outline buttons do not fit on the band.
   */
  actions?: ReactNode;
  /** The navigation, usually a `NavList`. Left out, there is no sidebar and no menu button. */
  nav?: ReactNode;
  /** The page. Start it with an <h1>. */
  children: ReactNode;
  className?: string;
}

/**
 * The frame of an app screen: a header band in the key colour laid out like the DADS header
 * container ("slim" pattern: product name left, items right), navigation on a grey panel at the
 * side, the page in <main>.
 *
 * - On a narrow screen the navigation moves into a drawer, opened by the "Menu" button at the right
 *   end of the header (the DADS compact pattern).
 * - The first Tab stop is a "Skip to main content" link, for keyboard and screen reader users.
 */
export function AppShell({ title, actions, nav, children, className }: AppShellProps) {
  const messages = useMessages();
  const main = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // The drawer is the navigation of a narrow screen. When the window gets wide (a phone is
  // turned, a window is enlarged) the navigation shows at the side, and a drawer left open
  // would keep the page behind it out of reach: it closes.
  const narrow = useMediaQuery(narrowScreen);
  const leftOpenOnWide = menuOpen && !narrow;
  if (leftOpenOnWide) setMenuOpen(false);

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
        <div className={s.title}>{title}</div>
        {actions && <div className={s.actions}>{actions}</div>}
        {nav && (
          <div className={s.menuSlot}>
            <MenuButton icon={<MenuIcon />} onClick={handleOpenMenu}>
              {messages.appShell.openMenu}
            </MenuButton>
          </div>
        )}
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
