import { normalizeFileName } from '../file-upload/fileName';
import type { UploadItem, UploadStatus } from '../file-upload/types';
import type { UppyFileLike, UppyLike, UppyUploadResult } from './uppyTypes';

export type UppyItem = UploadItem<UppyUploadResult>;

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

/** One Uppy file as a row of the upload list. */
function toItem(file: UppyFileLike, failedMessage: string): UppyItem {
  const name = nameOf(file);
  const blob = fileOf(file, name);
  const status = statusOf(file);
  const item: UppyItem = {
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

/** What shows of a file. Two lists whose files show the same are the same list to the page. */
function looksTheSame(item: UppyItem, other: UppyItem): boolean {
  if (item.id !== other.id) return false;
  if (item.status !== other.status) return false;
  if (item.progress !== other.progress) return false;
  if (item.error !== other.error) return false;
  return item.name === other.name;
}

function sameItems(before: UppyItem[], next: UppyItem[]): boolean {
  if (before.length !== next.length) return false;
  return before.every((item, index) => looksTheSame(item, next[index]));
}

/**
 * The files of an Uppy instance as something React can subscribe to (`useSyncExternalStore`).
 * `read` returns the same list for as long as nothing that shows has changed, so the page, and
 * `onChange`, only hear about real changes.
 */
export function uppyItemStore(uppy: UppyLike, failedMessage: string) {
  let shown: UppyItem[] = [];

  const read = () => {
    const next = uppy.getFiles().map((file) => toItem(file, failedMessage));
    if (!sameItems(shown, next)) shown = next;
    return shown;
  };

  const subscribe = (onChange: () => void) => {
    uppy.on('state-update', onChange);
    return () => void uppy.off('state-update', onChange);
  };

  return { read, subscribe };
}
