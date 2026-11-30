import { cx } from '../theme/cx';
import { TabButton, type TabItem } from './TabButton';
import * as s from './Tabs.css';
import { useTabs, type TabsState } from './useTabs';

export interface TabsProps extends TabsState {
  /** What the tabs are for, for screen readers: "Application details". */
  label: string;
  items: TabItem[];
  className?: string;
}

/**
 * Views of the same thing, one at a time: the details, the history and the files of an application.
 * For going to another page, use links (`NavList`, `Breadcrumbs`), not tabs.
 * `value` + `onChange` when the app keeps which tab shows (a store, the URL).
 */
export function Tabs({ label, items, className, ...state }: TabsProps) {
  const ids = items.map((item) => item.id);
  const { listRef, selected, select, tabId, panelId, handleKeyDown } = useTabs(ids, state);
  const current = items.find((item) => item.id === selected);

  return (
    <div className={cx(s.root, className)}>
      {/* The key handler belongs to the list; the tabs inside it take the focus. */}
      {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className={s.list}
        onKeyDown={handleKeyDown}
      >
        {items.map((item) => (
          <TabButton
            key={item.id}
            item={item}
            selected={item.id === selected}
            tabId={tabId(item.id)}
            panelId={panelId(item.id)}
            onSelect={select}
          />
        ))}
      </div>
      {current && (
        <div
          role="tabpanel"
          id={panelId(current.id)}
          aria-labelledby={tabId(current.id)}
          // The panel can be focused, so the keyboard reaches its text right after the tabs.
          tabIndex={0}
          className={s.panel}
        >
          {current.content}
        </div>
      )}
    </div>
  );
}
