import { useCallback, useEffect, useRef } from 'react';
import type { UploadItem, UploadStatus } from './types';
import { useLatest } from '../hooks/useLatest';

export interface FileUploadAnnouncements {
  done: (name: string) => string;
  error: (name: string) => string;
  removed: (name: string) => string;
}

/**
 * Tells screen readers when a file finishes or fails. Percentages are not read out: too noisy.
 * Put `liveRef` on an element with `role="status"`; call `announce` for anything else to say.
 *
 * The live region is written to directly: an announcement is a message to the screen reader,
 * not something the component needs to draw from state.
 */
export function useUploadAnnouncements(items: UploadItem[], say: FileUploadAnnouncements) {
  const liveRef = useRef<HTMLSpanElement>(null);
  const announce = useCallback((message: string) => {
    if (liveRef.current) liveRef.current.textContent = message;
  }, []);

  // The newest wording: the effect runs when a file changes, not when the words do.
  const latest = useLatest(say);
  // The status each file had when it was last looked at, to say a change only once.
  const seen = useRef(new Map<string, UploadStatus>());

  useEffect(() => {
    for (const item of items) {
      if (seen.current.get(item.id) === item.status) continue;
      seen.current.set(item.id, item.status);
      if (item.status === 'done') announce(latest.current.done(item.name));
      if (item.status === 'error') announce(latest.current.error(item.name));
    }
  }, [items, announce, latest]);

  return { liveRef, announce };
}
