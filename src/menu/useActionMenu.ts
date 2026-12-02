import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { useControllableState } from '../theme/useControllableState';

export interface ActionMenuState {
  /** Whether the menu shows. Leave it out and the menu keeps it itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const ITEM = '[role="menuitem"]';

/**
 * Everything behind `ActionMenu`: open and closed, the keyboard (arrows, Home, End, Esc, Tab), and
 * closing when the person presses somewhere else. Closing with the keyboard or by choosing puts the
 * focus back on the button.
 */
export function useActionMenu({ open, defaultOpen = false, onOpenChange }: ActionMenuState) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setOpen] = useControllableState(open, defaultOpen, onOpenChange);

  const items = () => {
    if (!menuRef.current) return [];
    return [...menuRef.current.querySelectorAll<HTMLElement>(ITEM)];
  };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };
  const toggle = () => setOpen(!isOpen);

  // Opening moves the focus to the first action, as a menu is expected to.
  useEffect(() => {
    if (!isOpen) return;
    if (!menuRef.current) return;
    menuRef.current.querySelector<HTMLElement>(ITEM)?.focus();
  }, [isOpen]);

  // A press anywhere outside closes it, without moving the focus the person just chose.
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current) {
        if (!rootRef.current.contains(event.target as Node)) setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, setOpen]);

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    setOpen(true);
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const all = items();
    const index = all.indexOf(document.activeElement as HTMLElement);
    const last = all.length - 1;

    let next = -1;
    if (event.key === 'ArrowDown') next = index >= last ? 0 : index + 1;
    if (event.key === 'ArrowUp') next = index <= 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;

    if (next >= 0) {
      event.preventDefault();
      all[next].focus();
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      // Only this menu: a dialog or a drawer around it stays open.
      event.stopPropagation();
      close();
    }
    if (event.key === 'Tab') setOpen(false);
  };

  return {
    menuId,
    rootRef,
    buttonRef,
    menuRef,
    isOpen,
    close,
    toggle,
    handleButtonKeyDown,
    handleMenuKeyDown,
  };
}
