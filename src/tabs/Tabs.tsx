import { cx } from '../theme/cx';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';
import type { TabItem } from './TabButton';
import { TabList } from './TabList';
import { TabPanel } from './TabPanel';
import * as s from './Tabs.css';
import { useTabs, type TabsState } from './useTabs';

export interface TabsProps extends TabsState {
  /** What the tabs are for, for screen readers: "Application details". */
  label: string;
  items: TabItem[];
  /**
   * Where the tabs are, seen from the panel. Default: `top`. `left` and `right` suit many tabs or
   * long names; the arrow keys are then Up and Down.
   */
  position?: s.TabPosition;
  className?: string;
}

/**
 * Views of the same thing, one at a time: the details, the history and the files of an application.
 * For going to another page, use links (`NavList`, `Breadcrumbs`), not tabs.
 * `value` + `onChange` when the app keeps which tab shows (a store, the URL).
 */
export function Tabs({ label, items, position = 'top', className, ...state }: TabsProps) {
  const ids = items.map((item) => item.id);
  const vertical = position === 'left' || position === 'right';
  const { listRef, selected, select, tabId, panelId, handleKeyDown } = useTabs(
    ids,
    vertical,
    state,
  );
  const current = items.find((item) => item.id === selected);

  const list = (
    <TabList
      label={label}
      items={items}
      selected={selected}
      position={position}
      listRef={listRef}
      tabId={tabId}
      panelId={panelId}
      onSelect={select}
      onKeyDown={handleKeyDown}
    />
  );
  // The panel appears anew when another tab is chosen (`key`), not when the page opens on one.
  const chosenHere = useChangedSinceMount(selected);
  const panel = current && (
    <TabPanel
      key={current.id}
      moving={chosenHere}
      item={current}
      position={position}
      tabId={tabId(current.id)}
      panelId={panelId(current.id)}
    />
  );

  // The order on the screen is the order in the page, so Tab moves the way the eye does.
  const tabsFirst = position === 'top' || position === 'left';

  return (
    <div className={cx(s.root[position], className)}>
      {tabsFirst && list}
      {panel}
      {!tabsFirst && list}
    </div>
  );
}
