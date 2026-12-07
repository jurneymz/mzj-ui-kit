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
