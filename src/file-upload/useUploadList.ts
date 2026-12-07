import { useCallback, useEffect, useRef, useState } from 'react';
import type { UploadItem } from './types';
import { useLatest } from '../hooks/useLatest';

type Change<R> = (before: UploadItem<R>[]) => UploadItem<R>[];

/**
 * The list of uploads, and the one place it changes. `update` shows the new list and tells the
 * parent in the same step. (Telling the parent from an effect that watches the list would draw
 * the parent a second time, and tell it once more when the list first appears.)
 *
 * `current` reads the list as it is now, for functions that outlive a render: an upload can
 * take minutes. After the part has left the page nothing changes and nothing is reported.
 */
export function useUploadList<R>(onChange?: (items: UploadItem<R>[]) => void) {
  const [items, setItems] = useState<UploadItem<R>[]>([]);
  const list = useRef<UploadItem<R>[]>([]);
  const gone = useRef(false);
  const latest = useLatest({ onChange });

  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
    };
  }, []);

  const current = useCallback(() => list.current, []);

  const update = useCallback(
    (change: Change<R>) => {
      if (gone.current) return;
      const next = change(list.current);
      if (next === list.current) return;
      list.current = next;
      setItems(next);
      latest.current.onChange?.(next);
    },
    [latest],
  );

  /** Changes one file. A file that was taken off the list meanwhile is left alone. */
  const patch = useCallback(
    (id: string, change: Partial<UploadItem<R>>) => {
      const changed = (item: UploadItem<R>) => {
        if (item.id !== id) return item;
        return { ...item, ...change };
      };
      update((before) => {
        if (!before.some((item) => item.id === id)) return before;
        return before.map(changed);
      });
    },
    [update],
  );

  return { items, current, update, patch };
}
