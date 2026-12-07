import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import { normalizeFileName } from '../file-upload/fileName';
import type { FileUploadController, Rejection } from '../file-upload/types';
import { useMessages } from '../locale/LocaleContext';
import { uppyItemStore } from './uppyItems';
import type { UppyLike, UppyUploadResult, UseUppyUploadOptions } from './uppyTypes';

/** Uppy reports a failed upload on the file itself, so the rejected promise has nothing more to say. */
const ignore = () => undefined;

function removeAll(uppy: UppyLike) {
  uppy.getFiles().forEach((file) => uppy.removeFile(file.id));
}

/** Gives the files to Uppy. Uppy throws when a restriction is broken; its message says which one. */
function addFiles(uppy: UppyLike, files: File[], failedMessage: string) {
  const rejected: Rejection[] = [];
  let added = 0;
  for (const file of files) {
    const name = normalizeFileName(file.name);
    try {
      uppy.addFile({ name, type: file.type, data: file, source: 'mzj-ui-kit', meta: { name } });
      added += 1;
    } catch (error) {
      let message = failedMessage;
      if (error instanceof Error) message = error.message;
      rejected.push({ name, reason: 'type', message });
    }
  }
  return { added, rejected };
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
  const store = useMemo(() => uppyItemStore(uppy, failedMessage), [uppy, failedMessage]);
  const items = useSyncExternalStore(store.subscribe, store.read, store.read);
  const [rejections, setRejections] = useState<Rejection[]>([]);

  const remove = useCallback((id: string) => uppy.removeFile(id), [uppy]);

  const add = useCallback<FileUploadController<UppyUploadResult>['add']>(
    (incoming, { replace = false } = {}) => {
      if (replace) removeAll(uppy);
      const { added, rejected } = addFiles(uppy, Array.from(incoming), failedMessage);
      setRejections(rejected);

      // Uppy starts by itself when `autoProceed` is on; otherwise this starts it.
      const startsItself = uppy.opts.autoProceed === true;
      if (added === 0) return;
      if (!autoStart) return;
      if (startsItself) return;
      void uppy.upload().catch(ignore);
    },
    [uppy, autoStart, failedMessage],
  );

  const retry = useCallback((id: string) => void uppy.retryUpload(id).catch(ignore), [uppy]);

  const clear = useCallback(() => {
    removeAll(uppy);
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
