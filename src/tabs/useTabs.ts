import { useId, useRef, type KeyboardEvent } from 'react';
import { useControllableState } from '../theme/useControllableState';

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
  const [selected, setSelected] = useControllableState(value, defaultValue ?? ids[0], onChange);

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = ids.indexOf(selected);
    const last = ids.length - 1;

    let next = -1;
    // Tabs side by side move with Left and Right; tabs in a column with Up and Down.
    let forward = 'ArrowRight';
    let back = 'ArrowLeft';
    if (vertical) {
      forward = 'ArrowDown';
      back = 'ArrowUp';
    }
    if (event.key === forward) next = index >= last ? 0 : index + 1;
    if (event.key === back) next = index <= 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next < 0) return;

    event.preventDefault();
    setSelected(ids[next]);
    listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  return { listRef, selected, select: setSelected, tabId, panelId, handleKeyDown };
}
