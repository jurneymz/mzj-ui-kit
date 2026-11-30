import type { ReactNode } from 'react';
import * as s from './Tabs.css';

export interface TabItem {
  /** Given back to `onChange`. */
  id: string;
  label: ReactNode;
  /** What shows under the tabs when this one is chosen. */
  content: ReactNode;
}

export interface TabButtonProps {
  item: TabItem;
  selected: boolean;
  tabId: string;
  panelId: string;
  onSelect: (id: string) => void;
}

/** One tab of `Tabs`. Only the chosen tab is in the Tab order; the arrows reach the others. */
export function TabButton({ item, selected, tabId, panelId, onSelect }: TabButtonProps) {
  const handleClick = () => onSelect(item.id);

  let className = s.tab.other;
  let tabIndex = -1;
  if (selected) {
    className = s.tab.selected;
    tabIndex = 0;
  }

  return (
    <button
      type="button"
      role="tab"
      id={tabId}
      aria-selected={selected}
      aria-controls={panelId}
      tabIndex={tabIndex}
      className={className}
      onClick={handleClick}
    >
      <span className={s.label}>
        {item.label}
        {/* The same words in bold, not shown: the tab is as wide chosen as not, so nothing moves. */}
        <span aria-hidden="true" className={s.sizer}>
          {item.label}
        </span>
      </span>
    </button>
  );
}
