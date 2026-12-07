import { formatBytes } from './fileName';
import { en } from '../locale/en';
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
