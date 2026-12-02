import type { KeyboardEvent, RefObject } from 'react';
import { TabButton, type TabItem } from './TabButton';
import * as s from './Tabs.css';

export interface TabListProps {
  label: string;
  items: TabItem[];
  selected: string;
  position: s.TabPosition;
  listRef: RefObject<HTMLDivElement | null>;
  tabId: (id: string) => string;
  panelId: (id: string) => string;
  onSelect: (id: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}

/** The row (or column) of tabs. The key handler belongs to the list; the tabs take the focus. */
export function TabList({
  label,
  items,
  selected,
  position,
  listRef,
  tabId,
  panelId,
  onSelect,
  onKeyDown,
}: TabListProps) {
  let orientation: 'horizontal' | 'vertical' = 'horizontal';
  if (position === 'left') orientation = 'vertical';
  if (position === 'right') orientation = 'vertical';

  return (
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
      className={s.list[position]}
      onKeyDown={onKeyDown}
    >
      {items.map((item) => (
        <TabButton
          key={item.id}
          item={item}
          selected={item.id === selected}
          position={position}
          tabId={tabId(item.id)}
          panelId={panelId(item.id)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
