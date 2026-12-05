import type { AnimationEvent, ReactNode } from 'react';
import { IconButton } from '../button/IconButton';
import { MoreHorizIcon } from '../icons';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import * as s from './ActionMenu.css';
import { ActionMenuRow, type ActionMenuItem } from './ActionMenuRow';
import { useActionMenu, type ActionMenuState } from './useActionMenu';
import { usePresence } from '../theme/usePresence';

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
  // It stays in the page while it fades out, and cannot be pressed meanwhile.
  const { present, closing, finish } = usePresence(isOpen);

  let movement;
  if (openedHere) movement = enter.drop;
  if (closing) movement = s.leaving;

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    // Only the menu itself: movements of what is inside it come up here too.
    if (event.target !== event.currentTarget) return;
    if (closing) finish();
  };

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
      {present && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          tabIndex={-1}
          aria-label={label}
          className={cx(s.menu, movement)}
          onAnimationEnd={handleAnimationEnd}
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
