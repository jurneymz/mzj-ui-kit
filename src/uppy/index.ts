import { useCallback, useEffect, useState } from 'react';
import { normalizeFileName } from '../file-upload/fileName';
import type { Rejection, UploadItem, UploadStatus } from '../file-upload/types';
import type { FileUploadController } from '../file-upload/useFileUpload';
import { useMessages } from '../locale/LocaleContext';

/**
 * Uppy adapter. Import from 'mzj-ui-kit/uppy'.
 *
 * Uppy keeps doing what it already does in your project: the queue, restrictions, retries, and the upload
 * itself through whichever plugin you use (@uppy/aws-s3 with multipart, tus, xhr-upload...).
 * This only swaps Uppy's own UI for the DADS one:
 *
 *   const controller = useUppyUpload(uppy);
 *   <FileUpload label="Attachments" controller={controller} />
 *
 * Written against the parts of @uppy/core that have been stable since v3. Nothing here imports Uppy,
 * so the package does not pin a version.
 */

/** The fields of an Uppy file that the adapter reads. */
export interface UppyFileLike {
  id: string;
  name?: string;
  type?: string;
  size?: number | null;
  data?: unknown;
  meta?: Record<string, unknown>;
  error?: string | null;
  progress?: {
    uploadStarted?: number | null;
    uploadComplete?: boolean;
    bytesUploaded?: number | false;
    bytesTotal?: number | null;
    percentage?: number;
  };
  uploadURL?: string;
  response?: { status?: number; body?: unknown; uploadURL?: string };
}

/** The part of an Uppy instance that the adapter calls. A real `Uppy` satisfies it. */
export interface UppyLike {
  getFiles(): UppyFileLike[];
  addFile(file: {
    name: string;
    type: string;
    data: File;
    source?: string;
    meta?: Record<string, unknown>;
  }): string;
  removeFile(id: string): void;
  retryUpload(id: string): Promise<unknown>;
  upload(): Promise<unknown>;
  on(event: 'state-update', handler: () => void): unknown;
  off(event: 'state-update', handler: () => void): unknown;
  opts: {
    autoProceed?: boolean;
    restrictions?: { allowedFileTypes?: readonly string[] | null };
  };
}

/** What a finished file contributes to the value. */
export interface UppyUploadResult {
  id: string;
  /** NFC-normalised name. */
  name: string;
  size: number;
  contentType: string;
  /** Where the file ended up, as reported by the upload plugin. */
  uploadURL?: string;
  /** Uppy's `file.meta`: put your own key or id there from the plugin's callbacks. */
  meta: Record<string, unknown>;
  /** Response body of the upload request, if the plugin keeps it. */
  body?: unknown;
}

export interface UseUppyUploadOptions {
  /** Call `uppy.upload()` after adding files. Skipped when Uppy has `autoProceed: true`. */
  autoStart?: boolean;
  /** Shown when Uppy reports a failure without a message. */
  failedMessage?: string;
}

function statusOf(file: UppyFileLike): UploadStatus {
  if (file.error) return 'error';
  if (!file.progress) return 'queued';
  if (file.progress.uploadComplete) return 'done';
  if (file.progress.uploadStarted) return 'uploading';
  return 'queued';
}

/** Fraction uploaded, 0 to 1. Prefers byte counts; falls back to Uppy's percentage. */
function progressOf(file: UppyFileLike, status: UploadStatus): number {
  if (status === 'done') return 1;
  if (!file.progress) return 0;

  const { bytesUploaded, bytesTotal, percentage } = file.progress;
  const total = bytesTotal || file.size || 0;
  if (typeof bytesUploaded === 'number') {
    if (total > 0) return Math.min(bytesUploaded / total, 1);
  }
  if (typeof percentage === 'number') return percentage / 100;
  return 0;
}

/** The browser File behind an Uppy file. Uppy may hold a plain Blob, which is wrapped to get a name. */
function fileOf(file: UppyFileLike, name: string): File {
  if (file.data instanceof File) return file.data;
  if (file.data instanceof Blob) return new File([file.data], name, { type: file.type });
  return new File([], name, { type: file.type });
}

function nameOf(file: UppyFileLike): string {
  if (file.meta) {
    if (typeof file.meta.name === 'string') return normalizeFileName(file.meta.name);
  }
  return normalizeFileName(file.name ?? '');
}

function resultOf(file: UppyFileLike, name: string, blob: File): UppyUploadResult {
  const response = file.response ?? {};
  return {
    id: file.id,
    name,
    size: file.size ?? blob.size,
    contentType: file.type || 'application/octet-stream',
    uploadURL: file.uploadURL ?? response.uploadURL,
    meta: file.meta ?? {},
    body: response.body,
  };
}

function toItem(file: UppyFileLike, failedMessage: string): UploadItem<UppyUploadResult> {
  const name = nameOf(file);
  const blob = fileOf(file, name);
  const status = statusOf(file);
  const item: UploadItem<UppyUploadResult> = {
    id: file.id,
    file: blob,
    name,
    status,
    progress: progressOf(file, status),
  };
  if (status === 'error') item.error = file.error || failedMessage;
  if (status === 'done') item.result = resultOf(file, name, blob);
  return item;
}

// Same reference while nothing visible changed, so React (and `onChange`) only fire on real changes.
function sameItems(a: UploadItem<UppyUploadResult>[], b: UploadItem<UppyUploadResult>[]) {
  return (
    a.length === b.length &&
    a.every((item, index) => {
      const other = b[index];
      return (
        item.id === other.id &&
        item.status === other.status &&
        item.progress === other.progress &&
        item.error === other.error &&
        item.name === other.name
      );
    })
  );
}

/**
 * Drives `FileUpload` (or `FileDropzone` + `FileList`) from an Uppy instance you created.
 * File type, size and count limits come from Uppy's `restrictions`; their messages are Uppy's.
 * File names are NFC-normalised before they reach Uppy, so your upload plugin sees composed names.
 */
export function useUppyUpload(
  uppy: UppyLike,
  { autoStart = true, failedMessage: customFailed }: UseUppyUploadOptions = {},
): FileUploadController<UppyUploadResult> {
  const messages = useMessages();
  const failedMessage = customFailed ?? messages.fileUpload.failed;
  const read = useCallback(
    () => uppy.getFiles().map((file) => toItem(file, failedMessage)),
    [uppy, failedMessage],
  );
  const [items, setItems] = useState(read);
  const [rejections, setRejections] = useState<Rejection[]>([]);

  useEffect(() => {
    const sync = () =>
      setItems((prev) => {
        const next = read();
        return sameItems(prev, next) ? prev : next;
      });
    sync();
    uppy.on('state-update', sync);
    return () => void uppy.off('state-update', sync);
  }, [uppy, read]);

  const remove = useCallback((id: string) => uppy.removeFile(id), [uppy]);

  const add = useCallback<FileUploadController<UppyUploadResult>['add']>(
    (incoming, { replace = false } = {}) => {
      if (replace) uppy.getFiles().forEach((file) => uppy.removeFile(file.id));
      const rejected: Rejection[] = [];
      let added = 0;
      for (const file of Array.from(incoming)) {
        const name = normalizeFileName(file.name);
        try {
          uppy.addFile({ name, type: file.type, data: file, source: 'mzj-ui-kit', meta: { name } });
          added += 1;
        } catch (error) {
          // Uppy throws when a restriction is broken; its message already says which one.
          let message = failedMessage;
          if (error instanceof Error) message = error.message;
          rejected.push({ name, reason: 'type', message });
        }
      }
      setRejections(rejected);
      // Uppy starts by itself when `autoProceed` is on; otherwise this starts it.
      const startsItself = uppy.opts.autoProceed === true;
      if (!added) return;
      if (!autoStart) return;
      if (startsItself) return;
      void uppy.upload().catch(() => undefined);
    },
    [uppy, autoStart, failedMessage],
  );

  const retry = useCallback(
    (id: string) => void uppy.retryUpload(id).catch(() => undefined),
    [uppy],
  );

  const clear = useCallback(() => {
    uppy.getFiles().forEach((file) => uppy.removeFile(file.id));
    setRejections([]);
  }, [uppy]);

  return {
    items,
    rejections,
    isUploading: items.some((item) => item.status === 'queued' || item.status === 'uploading'),
    add,
    remove,
    retry,
    clear,
  };
}

/** `accept` string for `FileUpload` from Uppy's `restrictions.allowedFileTypes`. */
export function uppyAccept(uppy: UppyLike): string | undefined {
  const { restrictions } = uppy.opts;
  if (!restrictions) return undefined;
  if (!restrictions.allowedFileTypes) return undefined;
  if (restrictions.allowedFileTypes.length === 0) return undefined;
  return restrictions.allowedFileTypes.join(',');
}
