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

export const defaultFileListLabels: FileListLabels = {
  queued: 'Waiting',
  uploading: (percent) => `Uploading ${percent}%`,
  done: 'Uploaded',
  error: 'Failed',
  remove: (name) => `Remove ${name}`,
  retry: (name) => `Try ${name} again`,
  progress: (name) => `Upload progress of ${name}`,
};
