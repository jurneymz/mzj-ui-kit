import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import type { TabItem } from './TabButton';
import * as s from './Tabs.css';

export interface TabPanelProps {
  item: TabItem;
  position: s.TabPosition;
  tabId: string;
  panelId: string;
  /** Appear in place: another tab was chosen. */
  moving?: boolean;
}

/** What the chosen tab shows. It can be focused, so the keyboard reaches its text after the tabs. */
export function TabPanel({ item, position, tabId, panelId, moving = false }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={tabId}
      tabIndex={0}
      className={cx(s.panel[position], moving && enter.fade)}
    >
      {item.content}
    </div>
  );
}
