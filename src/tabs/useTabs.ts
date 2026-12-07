import { useId, useRef, type KeyboardEvent } from 'react';
import { useControllableState } from '../hooks/useControllableState';
import { rovingIndex } from '../hooks/roving';

export interface TabsState {
  /** The `id` of the tab that shows. Leave it out and the tabs keep it themselves. */
  value?: string;
  /** Default: the first tab. */
  defaultValue?: string;
  onChange?: (id: string) => void;
}

/**
 * Behind `Tabs`: which tab shows, and the keyboard of the ARIA tabs pattern. The arrows move to the
 * tab beside (and round the ends), Home and End to the first and last; the tab that gets the focus
 * shows at once.
 */
export function useTabs(
  ids: string[],
  vertical: boolean,
  { value, defaultValue, onChange }: TabsState,
) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [asked, setSelected] = useControllableState(value, defaultValue ?? ids[0], onChange);
  // A tab that is not there (it was taken away, or the app gave an unknown id) cannot show:
  // the first one does. Otherwise there would be no panel, and no tab to reach with Tab.
  let selected = asked;
  if (!ids.includes(asked)) selected = ids[0];

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = ids.indexOf(selected);
    const last = ids.length - 1;

    // Tabs side by side move with Left and Right; tabs in a column with Up and Down.
    let direction: 'row' | 'column' = 'row';
    if (vertical) direction = 'column';
    const next = rovingIndex(event.key, index, last, direction);
    if (next < 0) return;

    event.preventDefault();
    setSelected(ids[next]);
    listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  return { listRef, selected, select: setSelected, tabId, panelId, handleKeyDown };
}
