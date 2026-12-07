export type UploadStatus = 'queued' | 'uploading' | 'done' | 'error';

export interface UploadItem<R = unknown> {
  id: string;
  /** The file exactly as the browser gave it. Its bytes are sent as they are. */
  file: File;
  /** File name made safe to show and to send: see `normalizeFileName`. */
  name: string;
  status: UploadStatus;
  /** 0 to 1. */
  progress: number;
  /** Why it failed, when `status` is 'error'. */
  error?: string;
  /** What the uploader returned, when `status` is 'done'. */
  result?: R;
}

export interface UploadContext {
  /** Same as `UploadItem.name`. */
  name: string;
  /** Aborted when the user removes the file or the component unmounts. */
  signal: AbortSignal;
  /** Report progress as a fraction, 0 to 1. */
  onProgress: (fraction: number) => void;
}

/** Sends one file somewhere and resolves with whatever you want to keep (a key, a URL, an id). */
export type Uploader<R = unknown> = (file: File, context: UploadContext) => Promise<R>;

export type RejectReason = 'type' | 'size' | 'count' | 'duplicate';

export interface Rejection {
  name: string;
  reason: RejectReason;
  message: string;
}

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
