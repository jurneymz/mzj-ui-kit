import type { Messages } from './messages';

export const en: Messages = {
  field: {
    required: 'Required',
    invalid: 'Invalid value',
  },
  email: {
    listLabel: 'Suggested addresses',
    count: (count) => (count === 1 ? '1 suggestion' : `${count} suggestions`),
  },
  copy: {
    button: 'Copy link',
    copied: 'Copied',
  },
  dialog: {
    close: 'Close',
  },
  fileUpload: {
    chooseOne: 'Choose a file',
    chooseMany: 'Choose files',
    dropOne: 'or drop a file here',
    dropMany: 'or drop files here',
    queued: 'Waiting',
    uploading: (percent) => `Uploading ${percent}%`,
    done: 'Uploaded',
    error: 'Failed',
    remove: (name) => `Remove ${name}`,
    retry: (name) => `Try ${name} again`,
    progress: (name) => `Upload progress of ${name}`,
    announceDone: (name) => `${name} uploaded.`,
    announceError: (name) => `${name} failed to upload.`,
    announceRemoved: (name) => `${name} removed.`,
    rejectType: (name) => `${name} is not an accepted file type.`,
    rejectSize: (name, maxSize) => `${name} is larger than ${maxSize}.`,
    rejectCount: (maxFiles) =>
      `You can add up to ${maxFiles} ${maxFiles === 1 ? 'file' : 'files'}.`,
    rejectDuplicate: (name) => `${name} is already in the list.`,
    failed: 'Upload failed. Try again.',
    stillUploading: 'Wait until every file has finished uploading.',
    hasFailed: 'Remove the files that failed, or try them again.',
  },
};
