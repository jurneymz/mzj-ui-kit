import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { FieldError } from '../form/field/FieldError';
import { Fieldset } from '../form/fieldset/Fieldset';
import { type FieldsetProps } from '../form/fieldset/FieldsetBase';
import { useMergedRefs } from '../theme/useMergedRefs';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './FileUpload.css';
import type { UploadItem, UploadStatus, Uploader } from './types';
import {
  useFileUpload,
  type FileUploadController,
  type UseFileUploadOptions,
} from './useFileUpload';
import { FileDropzone } from './FileDropzone';
import { FileList } from './FileList';
import { FileListLabels } from './fileListLabels';
import { useMessages } from '../locale/LocaleContext';

const missingUpload: Uploader<never> = () =>
  Promise.reject(new Error('FileUpload needs an `upload` function or a `controller`.'));

export interface FileUploadAnnouncements {
  done: (name: string) => string;
  error: (name: string) => string;
  removed: (name: string) => string;
}

export interface FileUploadProps<R = unknown>
  extends
    Omit<UseFileUploadOptions<R>, 'upload'>,
    Pick<FieldsetProps, 'description' | 'error' | 'required' | 'requiredLabel' | 'className'> {
  /** Sends one file: `createS3Uploader(...)` or your own function. Leave out when you pass `controller`. */
  upload?: Uploader<R>;
  /**
   * Upload state kept somewhere else, e.g. `useUppyUpload(uppy)` from 'mzj-ui-kit/uppy'.
   * With it, `upload`, `maxSize`, `maxFiles` and `concurrency` are ignored: the controller decides.
   */
  controller?: FileUploadController<R>;
  /** The question this upload answers, e.g. "Attachments". */
  label: ReactNode;
  /** Allow more than one file. With `false` the list holds one file and a new pick replaces it. */
  multiple?: boolean;
  disabled?: boolean;
  buttonLabel?: ReactNode;
  hint?: ReactNode;
  labels?: Partial<FileListLabels>;
  /** Sentences read out by screen readers when a file finishes, fails or is removed. */
  announcements?: Partial<FileUploadAnnouncements>;
  /** Receives the "choose" button, e.g. to focus it from a form library. */
  buttonRef?: React.Ref<HTMLButtonElement>;
}

/**
 * Pick or drop files, watch them upload, remove or retry each one.
 * Give it an `upload` function: `createS3Uploader` for S3, or your own.
 * For another layout, combine `useFileUpload`, `FileDropzone` and `FileList` yourself.
 */
export function FileUpload<R = unknown>({
  upload,
  controller,
  label,
  description,
  error,
  required,
  requiredLabel,
  className,
  multiple = true,
  disabled = false,
  buttonLabel,
  hint,
  labels,
  announcements,
  buttonRef,
  maxFiles,
  ...options
}: FileUploadProps<R>) {
  const { fileUpload } = useMessages();
  const say: FileUploadAnnouncements = {
    done: fileUpload.announceDone,
    error: fileUpload.announceError,
    removed: fileUpload.announceRemoved,
    ...announcements,
  };
  // The built-in queue always exists (hooks cannot be conditional) but stays empty when a controller is given.
  const { onChange, ...own } = options;
  const builtIn = useFileUpload<R>({
    upload: upload ?? missingUpload,
    maxFiles: multiple ? maxFiles : undefined,
    onChange: controller ? undefined : onChange,
    ...own,
  });
  const uploader = controller ?? builtIn;

  // With a controller, report its items the same way the built-in queue reports its own.
  let external: UploadItem<R>[] | undefined;
  if (controller) external = controller.items;
  // The newest `onChange` and wording, for the two effects below: they run when the items change,
  // not when the parent passes a new function or new words.
  const latest = useRef({ onChange, say });
  useEffect(() => {
    latest.current = { onChange, say };
  });

  useEffect(() => {
    if (!external) return;
    latest.current.onChange?.(external);
  }, [external]);

  const button = useRef<HTMLButtonElement | null>(null);
  const chooseButtonRef = useMergedRefs(button, buttonRef);

  // The live region is written to directly: an announcement is a message to the screen reader,
  // not something the component needs to render from state.
  const live = useRef<HTMLSpanElement>(null);
  const announce = useCallback((message: string) => {
    if (live.current) live.current.textContent = message;
  }, []);

  // Tell screen readers when a file finishes or fails. Percentages are not read out: too noisy.
  const seen = useRef(new Map<string, UploadStatus>());
  useEffect(() => {
    for (const item of uploader.items) {
      if (seen.current.get(item.id) === item.status) continue;
      seen.current.set(item.id, item.status);
      if (item.status === 'done') announce(latest.current.say.done(item.name));
      if (item.status === 'error') announce(latest.current.say.error(item.name));
    }
  }, [uploader.items, announce]);

  const handleRemove = (id: string) => {
    const item = uploader.items.find((entry) => entry.id === id);
    uploader.remove(id);
    if (item) announce(say.removed(item.name));
    // The removed row's button is gone: move focus to the choose button instead of losing it.
    if (button.current) button.current.focus();
  };

  const handleFiles = (files: File[]) => {
    if (multiple) uploader.add(files);
    else uploader.add(files.slice(0, 1), { replace: true }); // one file only: the new pick replaces the old
  };

  // A disabled upload shows its files but offers no remove or retry buttons.
  const actions = disabled ? {} : { remove: handleRemove, retry: uploader.retry };

  return (
    <Fieldset
      legend={label}
      description={description}
      error={error}
      required={required}
      requiredLabel={requiredLabel}
      className={className}
    >
      <div className={s.root}>
        <FileDropzone
          ref={chooseButtonRef}
          accept={options.accept}
          multiple={multiple}
          disabled={disabled}
          invalid={Boolean(error)}
          buttonLabel={buttonLabel}
          hint={hint}
          onFiles={handleFiles}
        />
        {uploader.rejections.length > 0 && (
          <ul className={s.messages} role="alert">
            {uploader.rejections.map((rejection, index) => (
              // The whole list is replaced each time files are added, and two files can have
              // the same name: the position is the key.
              <li key={index}>
                <FieldError>{rejection.message}</FieldError>
              </li>
            ))}
          </ul>
        )}
        <FileList
          items={uploader.items}
          onRemove={actions.remove}
          onRetry={actions.retry}
          labels={labels}
        />
        <VisuallyHidden ref={live} role="status" />
      </div>
    </Fieldset>
  );
}
