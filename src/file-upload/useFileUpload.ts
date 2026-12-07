import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fileUploadMessagesOf, type FileUploadMessages } from './fileUploadMessages';
import { sortFiles } from './sortFiles';
import type { FileUploadController, Rejection, UploadItem, Uploader } from './types';
import { useUploadList } from './useUploadList';
import { useMessages } from '../locale/LocaleContext';
import { useLatest } from '../hooks/useLatest';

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

/** Why an upload failed, as a sentence: what the uploader threw, or `fallback` when it said nothing. */
function reasonOf(error: unknown, fallback: string): string {
  if (!(error instanceof Error)) return fallback;
  if (!error.message) return fallback;
  return error.message;
}

const withinOne = (fraction: number) => Math.min(Math.max(fraction, 0), 1);

const isWaiting = (item: UploadItem) => item.status === 'queued';
const isRunning = (item: UploadItem) => item.status === 'uploading';

/**
 * State for a list of uploads: validation, a queue with limited concurrency, progress, cancel and retry.
 * `FileUpload` uses it. Call it yourself to build a different layout from `FileDropzone` and `FileList`.
 *
 * In three parts: the list (`useUploadList`), the queue that sends the files, and what the
 * person can do with the list (`add`, `remove`, `retry`, `clear`).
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
  const locale = useMessages();
  const text = useMemo(
    () => ({ ...fileUploadMessagesOf(locale), ...messages }),
    [locale, messages],
  );
  const { items, current, update, patch } = useUploadList<R>(onChange);
  const [rejections, setRejections] = useState<Rejection[]>([]);
  // The newest props, for uploads that are still running when the parent has drawn again.
  const latest = useLatest({ upload, text });

  // The queue. One switch per upload in flight, to cancel it.
  const controllers = useRef(new Map<string, AbortController>());
  const cancelAll = useCallback(() => {
    controllers.current.forEach((controller) => controller.abort());
  }, []);

  const start = useCallback(
    (item: UploadItem<R>) => {
      const controller = new AbortController();
      controllers.current.set(item.id, controller);
      patch(item.id, { status: 'uploading', progress: 0, error: undefined });

      const succeed = (result: R) => patch(item.id, { status: 'done', progress: 1, result });
      const fail = (error: unknown) => {
        if (controller.signal.aborted) return; // removed by the user
        patch(item.id, { status: 'error', error: reasonOf(error, latest.current.text.failed) });
      };
      const forget = () => controllers.current.delete(item.id);

      latest.current
        .upload(item.file, {
          name: item.name,
          signal: controller.signal,
          onProgress: (fraction) => patch(item.id, { progress: withinOne(fraction) }),
        })
        .then(succeed, fail)
        .finally(forget);
    },
    [patch, latest],
  );

  // Start waiting files while there is room.
  useEffect(() => {
    const room = concurrency - items.filter(isRunning).length;
    const notStarted = (item: UploadItem<R>) => !controllers.current.has(item.id);
    items.filter(isWaiting).filter(notStarted).slice(0, Math.max(0, room)).forEach(start);
  }, [items, concurrency, start]);

  // Leaving the page cancels what is still in flight.
  useEffect(() => cancelAll, [cancelAll]);

  // What the person can do with the list.
  const add = useCallback<FileUploadController<R>['add']>(
    (incoming, { replace = false } = {}) => {
      // `replace` swaps the whole list for the new files (single-file mode).
      let kept = current();
      if (replace) kept = [];
      const rules = { accept, maxSize, maxFiles };
      const { accepted, rejected } = sortFiles(Array.from(incoming), kept, rules, text);

      setRejections(rejected);
      if (accepted.length === 0) return;
      if (replace) cancelAll();
      update(() => [...kept, ...accepted]);
    },
    [accept, maxSize, maxFiles, text, current, update, cancelAll],
  );

  const remove = useCallback(
    (id: string) => {
      controllers.current.get(id)?.abort();
      update((before) => before.filter((item) => item.id !== id));
    },
    [update],
  );

  const retry = useCallback(
    (id: string) => patch(id, { status: 'queued', progress: 0, error: undefined }),
    [patch],
  );

  const clear = useCallback(() => {
    cancelAll();
    update(() => []);
    setRejections([]);
  }, [update, cancelAll]);

  const isUploading = items.some(isWaiting) || items.some(isRunning);
  return { items, rejections, isUploading, add, remove, retry, clear };
}
