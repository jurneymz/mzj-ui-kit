import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fileExtension, formatBytes, normalizeFileName } from './fileName';
import type { RejectReason, Rejection, UploadItem, Uploader } from './types';
import { en } from '../locale/en';
import { useMessages } from '../locale/LocaleContext';
import type { Messages } from '../locale/messages';

export interface FileUploadMessages {
  type: (name: string) => string;
  size: (name: string, maxSize: number) => string;
  count: (maxFiles: number) => string;
  duplicate: (name: string) => string;
  /** Shown when the uploader throws something without a message. */
  failed: string;
}

/** The rejection and failure messages in the given locale. */
export function fileUploadMessagesOf({ fileUpload }: Messages): FileUploadMessages {
  return {
    type: fileUpload.rejectType,
    size: (name, maxSize) => fileUpload.rejectSize(name, formatBytes(maxSize)),
    count: fileUpload.rejectCount,
    duplicate: fileUpload.rejectDuplicate,
    failed: fileUpload.failed,
  };
}

/** English messages. The hook uses the current locale; this is for code that runs outside React. */
export const defaultFileUploadMessages = fileUploadMessagesOf(en);

export interface UseFileUploadOptions<R> {
  /** Sends one file. Use `createS3Uploader` for S3, or write your own. */
  upload: Uploader<R>;
  /** Same syntax as the `accept` attribute: ".pdf,image/*,application/zip". */
  accept?: string;
  /** Largest file allowed, in bytes. */
  maxSize?: number;
  /** Most files allowed in the list. */
  maxFiles?: number;
  /** How many uploads run at once. */
  concurrency?: number;
  /** Called whenever the list or any file's state changes. */
  onChange?: (items: UploadItem<R>[]) => void;
  messages?: Partial<FileUploadMessages>;
}

function accepts(file: File, accept: string | undefined): boolean {
  if (!accept) return true;
  const extension = fileExtension(file.name);
  return accept
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token.startsWith('.')) return extension === token;
      if (token.endsWith('/*')) return file.type.toLowerCase().startsWith(token.slice(0, -1));
      return file.type.toLowerCase() === token;
    });
}

let counter = 0;
const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `file-${Date.now()}-${(counter += 1)}`;

const sameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

/** What `useFileUpload` returns. Anything with this shape can drive `FileUpload` (see `mzj-ui-kit/uppy`). */
export interface FileUploadController<R = unknown> {
  items: UploadItem<R>[];
  /** Files refused by the last `add`, with the reason as a sentence. */
  rejections: Rejection[];
  /** True while any file is waiting or uploading. Block the submit button with it. */
  isUploading: boolean;
  /** Add files from an `<input type="file">` or a drop. `replace` swaps the whole list (single-file mode). */
  add: (files: FileList | readonly File[], options?: { replace?: boolean }) => void;
  /** Take a file off the list. Cancels it if it is still uploading. */
  remove: (id: string) => void;
  /** Put a failed file back in the queue. */
  retry: (id: string) => void;
  /** Empty the list and cancel everything. */
  clear: () => void;
}

/**
 * State for a list of uploads: validation, a queue with limited concurrency, progress, cancel and retry.
 * `FileUpload` uses it. Call it yourself to build a different layout from `FileDropzone` and `FileList`.
 */
export function useFileUpload<R = unknown>({
  upload,
  accept,
  maxSize,
  maxFiles,
  concurrency = 3,
  onChange,
  messages,
}: UseFileUploadOptions<R>): FileUploadController<R> {
  const [items, setItems] = useState<UploadItem<R>[]>([]);
  const [rejections, setRejections] = useState<Rejection[]>([]);
  const controllers = useRef(new Map<string, AbortController>());
  const locale = useMessages();
  const text = useMemo(
    () => ({ ...fileUploadMessagesOf(locale), ...messages }),
    [locale, messages],
  );

  // The newest props, for callbacks that outlive a render (an upload can take minutes).
  // Kept in a ref and refreshed after every render, so those callbacks never see stale values.
  const latest = useRef({ upload, onChange, text });
  useEffect(() => {
    latest.current = { upload, onChange, text };
  });

  // The list as it is now, for the same callbacks. `update` is the one place it changes: it
  // shows the new list and tells the parent in the same step. (Telling the parent from an effect
  // that watches the list would draw the parent a second time, and tell it once more on mount.)
  const list = useRef<UploadItem<R>[]>([]);
  const gone = useRef(false);
  const update = useCallback((change: (before: UploadItem<R>[]) => UploadItem<R>[]) => {
    if (gone.current) return;
    const next = change(list.current);
    if (next === list.current) return;
    list.current = next;
    setItems(next);
    latest.current.onChange?.(next);
  }, []);

  const patch = useCallback(
    (id: string, change: Partial<UploadItem<R>>) => {
      update((before) => {
        if (!before.some((item) => item.id === id)) return before;
        return before.map((item) => (item.id === id ? { ...item, ...change } : item));
      });
    },
    [update],
  );

  const start = useCallback(
    (item: UploadItem<R>) => {
      const controller = new AbortController();
      controllers.current.set(item.id, controller);
      patch(item.id, { status: 'uploading', progress: 0, error: undefined });
      latest.current
        .upload(item.file, {
          name: item.name,
          signal: controller.signal,
          onProgress: (fraction) =>
            patch(item.id, { progress: Math.min(Math.max(fraction, 0), 1) }),
        })
        .then(
          (result) => patch(item.id, { status: 'done', progress: 1, result }),
          (error: unknown) => {
            if (controller.signal.aborted) return; // removed by the user
            let message = latest.current.text.failed;
            if (error instanceof Error) {
              if (error.message) message = error.message;
            }
            patch(item.id, { status: 'error', error: message });
          },
        )
        .finally(() => controllers.current.delete(item.id));
    },
    [patch],
  );

  // Run the queue: start waiting files while there is room.
  useEffect(() => {
    const running = items.filter((item) => item.status === 'uploading').length;
    items
      .filter((item) => item.status === 'queued' && !controllers.current.has(item.id))
      .slice(0, Math.max(0, concurrency - running))
      .forEach(start);
  }, [items, concurrency, start]);

  // Leaving the page cancels what is still in flight, and nothing is reported after that.
  useEffect(() => {
    const live = controllers.current;
    gone.current = false;
    return () => {
      gone.current = true;
      live.forEach((controller) => controller.abort());
    };
  }, []);

  /** Add files from an `<input type="file">` or a drop. Files that break a rule go to `rejections`. */
  const add = useCallback(
    (incoming: FileList | readonly File[], { replace = false }: { replace?: boolean } = {}) => {
      // `replace` swaps the whole list for the new files (single-file mode).
      const current = replace ? [] : list.current;
      const accepted: UploadItem<R>[] = [];
      const rejected: Rejection[] = [];
      const reject = (file: File, reason: RejectReason, message: string) =>
        rejected.push({ name: normalizeFileName(file.name), reason, message });
      let overLimit = false;
      // No limit given: nothing is too large, and the list is never full.
      const sizeLimit = maxSize ?? Infinity;
      const fileLimit = maxFiles ?? Infinity;

      for (const file of Array.from(incoming)) {
        const name = normalizeFileName(file.name);
        const already = [...current, ...accepted];

        // The first reason that applies is the one the person is told.
        if (!accepts(file, accept)) {
          reject(file, 'type', text.type(name));
          continue;
        }
        if (file.size > sizeLimit) {
          reject(file, 'size', text.size(name, sizeLimit));
          continue;
        }
        if (already.some((item) => sameFile(item.file, file))) {
          reject(file, 'duplicate', text.duplicate(name));
          continue;
        }
        if (already.length >= fileLimit) {
          overLimit = true;
          continue;
        }
        accepted.push({ id: newId(), file, name, status: 'queued', progress: 0 });
      }
      // One message for all the files that were one too many.
      if (overLimit) rejected.push({ name: '', reason: 'count', message: text.count(fileLimit) });

      setRejections(rejected);
      if (accepted.length === 0) return;
      if (replace) {
        controllers.current.forEach((controller) => controller.abort());
        update(() => accepted);
        return;
      }
      update((before) => [...before, ...accepted]);
    },
    [accept, maxSize, maxFiles, text, update],
  );

  /** Take a file off the list. Cancels it if it is still uploading. */
  const remove = useCallback(
    (id: string) => {
      controllers.current.get(id)?.abort();
      update((before) => before.filter((item) => item.id !== id));
    },
    [update],
  );

  /** Put a failed file back in the queue. */
  const retry = useCallback(
    (id: string) => patch(id, { status: 'queued', progress: 0, error: undefined }),
    [patch],
  );

  /** Empty the list and cancel everything. */
  const clear = useCallback(() => {
    controllers.current.forEach((controller) => controller.abort());
    update(() => []);
    setRejections([]);
  }, [update]);

  return {
    items,
    /** Files refused by the last `add`, with the reason as a sentence. */
    rejections,
    /** True while any file is waiting or uploading. Block the submit button with it. */
    isUploading: items.some((item) => item.status === 'queued' || item.status === 'uploading'),
    add,
    remove,
    retry,
    clear,
  };
}
