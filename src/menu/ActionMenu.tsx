import type { ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { MoreHorizIcon } from '../icons';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import * as s from './ActionMenu.css';
import { ActionMenuRow, type ActionMenuItem } from './ActionMenuRow';
import { useActionMenu, type ActionMenuState } from './useActionMenu';

export interface ActionMenuProps extends ActionMenuState {
  /** What the button opens, for screen readers: "Actions for Fee question". */
  label: string;
  items: ActionMenuItem[];
  /** Called with the `id` of the chosen action. The menu closes by itself. */
  onSelect: (id: string) => void;
  /** Default: three dots. */
  icon?: ReactNode;
  className?: string;
}

/**
 * A button that opens a short list of actions for one thing: a row of a list, a card, a file.
 * Arrow keys move through the actions, Enter chooses, Esc closes. `open` can be left to the menu
 * or kept by the app (`open` + `onOpenChange`).
 */
export function ActionMenu({
  label,
  items,
  onSelect,
  icon = <MoreHorizIcon />,
  className,
  ...state
}: ActionMenuProps) {
  const {
    menuId,
    rootRef,
    buttonRef,
    menuRef,
    isOpen,
    close,
    toggle,
    handleButtonKeyDown,
    handleMenuKeyDown,
  } = useActionMenu(state);

  // The menu comes down when it is opened, not when the page opens with it open.
  const openedHere = useChangedSinceMount(isOpen);

  const handleSelect = (id: string) => {
    close();
    onSelect(id);
  };

  return (
    <div ref={rootRef} className={cx(s.root, className)}>
      <IconButton
        ref={buttonRef}
        variant="ghost"
        icon={icon}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={toggle}
        onKeyDown={handleButtonKeyDown}
      />
      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          tabIndex={-1}
          aria-label={label}
          className={cx(s.menu, openedHere && enter.drop)}
          onKeyDown={handleMenuKeyDown}
        >
          {items.map((item) => (
            <ActionMenuRow key={item.id} item={item} onSelect={handleSelect} />
          ))}
        </div>
      )}
    </div>
  );
}
