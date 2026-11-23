/**
 * Every piece of text the components show or read out on their own.
 * A project never has to pass these one by one: wrap the app in `LocaleProvider` and they all switch.
 * A prop on a component (for example `labels` on `FileList`) still wins over the locale.
 */
export interface Messages {
  field: {
    /** Written next to the label of a field that must be filled in. */
    required: string;
    /** Shown when a validation rule fails without a message of its own. */
    invalid: string;
  };
  email: {
    /** Accessible name of the suggestion list. */
    listLabel: string;
    /** Read out when the number of suggestions changes. */
    count: (count: number) => string;
  };
  copy: {
    /** Accessible name of the copy button. */
    button: string;
    /** Shown and read out after copying. */
    copied: string;
  };
  dialog: {
    /** Accessible name of the close button. */
    close: string;
  };
  fileUpload: {
    chooseOne: string;
    chooseMany: string;
    dropOne: string;
    dropMany: string;
    queued: string;
    uploading: (percent: number) => string;
    done: string;
    /** Prefix of the reason: "Failed: the reason". */
    error: string;
    remove: (name: string) => string;
    retry: (name: string) => string;
    progress: (name: string) => string;
    /** Read out by screen readers when a file finishes, fails or is removed. */
    announceDone: (name: string) => string;
    announceError: (name: string) => string;
    announceRemoved: (name: string) => string;
    /** Why a file was not added. `maxSize` is already formatted, e.g. "10 MB". */
    rejectType: (name: string) => string;
    rejectSize: (name: string, maxSize: string) => string;
    rejectCount: (maxFiles: number) => string;
    rejectDuplicate: (name: string) => string;
    /** Shown when an upload fails without a reason. */
    failed: string;
    /** Shown when a form is submitted too early. */
    stillUploading: string;
    hasFailed: string;
  };
}
