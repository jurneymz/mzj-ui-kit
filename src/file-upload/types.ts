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
