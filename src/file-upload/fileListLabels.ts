import { en } from '../locale/en';
import type { Messages } from '../locale/messages';

export interface FileListLabels {
  queued: string;
  uploading: (percent: number) => string;
  done: string;
  /** Prefix of the error message. */
  error: string;
  remove: (name: string) => string;
  retry: (name: string) => string;
  progress: (name: string) => string;
}

/** The labels of a file row in the given locale. */
export function fileListLabelsOf({ fileUpload }: Messages): FileListLabels {
  return {
    queued: fileUpload.queued,
    uploading: fileUpload.uploading,
    done: fileUpload.done,
    error: fileUpload.error,
    remove: fileUpload.remove,
    retry: fileUpload.retry,
    progress: fileUpload.progress,
  };
}

/** English labels. Components use the current locale; this is for code that runs outside React. */
export const defaultFileListLabels = fileListLabelsOf(en);
