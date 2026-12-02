import type { TabItem } from './TabButton';
import * as s from './Tabs.css';

export interface TabPanelProps {
  item: TabItem;
  position: s.TabPosition;
  tabId: string;
  panelId: string;
}

/** What the chosen tab shows. It can be focused, so the keyboard reaches its text after the tabs. */
export function TabPanel({ item, position, tabId, panelId }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={tabId}
      tabIndex={0}
      className={s.panel[position]}
    >
      {item.content}
    </div>
  );
}
