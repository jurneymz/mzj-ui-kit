import type { ReactNode } from 'react';
import * as s from './ActionMenu.css';

export interface ActionMenuItem {
  /** Given back to `onSelect`. */
  id: string;
  /** What the action does, in words: "Rename", "Delete". */
  label: ReactNode;
  icon?: ReactNode;
  /** It cannot be taken back. Shown in the error colour. */
  danger?: boolean;
}

export interface ActionMenuRowProps {
  item: ActionMenuItem;
  onSelect: (id: string) => void;
}

/** One action of an `ActionMenu`. */
export function ActionMenuRow({ item, onSelect }: ActionMenuRowProps) {
  const handleClick = () => onSelect(item.id);

  let className = s.item.normal;
  if (item.danger) className = s.item.danger;

  return (
    <button type="button" role="menuitem" tabIndex={-1} className={className} onClick={handleClick}>
      {item.icon}
      <span className={s.itemLabel}>{item.label}</span>
    </button>
  );
}
