import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type DragEvent,
  type ReactNode,
} from 'react';
import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { FieldError } from '../form/Field';
import { Fieldset, type FieldsetProps } from '../form/Fieldset';
import { AttentionFillIcon, CloseIcon, CompleteFillIcon, UpdateIcon } from '../icons';
import { cx } from '../theme/cx';
import { mergeRefs } from '../theme/refs';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import { formatBytes } from './fileName';
import * as s from './FileUpload.css';
import type { UploadItem, UploadStatus, Uploader } from './types';
import {
  useFileUpload,
  type FileUploadController,
  type UseFileUploadOptions,
} from './useFileUpload';

/* ----------------------------------------------------------------- dropzone */

export interface FileDropzoneProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onDrop'> {
  /** Called with the files the user picked or dropped. */
  onFiles: (files: File[]) => void;
  accept?: string;
  /** Allow more than one file per pick. */
  multiple?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** Text of the button. This is what keyboard and screen-reader users operate. */
  buttonLabel?: ReactNode;
  /** Text beside the button. Dropping is an extra for mouse users, never the only way. */
  hint?: ReactNode;
  /** Extra `aria-describedby` for the button, e.g. the id of the rules text. */
  describedBy?: string;
}

/** A button that opens the file picker, inside an area that also takes dropped files. */
export const FileDropzone = forwardRef<HTMLButtonElement, FileDropzoneProps>(function FileDropzone(
  {
    onFiles,
    accept,
    multiple = true,
    disabled = false,
    invalid = false,
    buttonLabel,
    hint,
    describedBy,
    className,
    ...rest
  },
  ref,
) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  // Default wording depends on whether one file or several are allowed.
  const defaults = multiple
    ? { button: 'Choose files', hint: 'or drop files here' }
    : { button: 'Choose a file', hint: 'or drop a file here' };
  const buttonText = buttonLabel ?? defaults.button;
  const hintText = hint ?? defaults.hint;

  const openPicker = () => {
    if (input.current) input.current.click();
  };

  /** Hands the files on. In single-file mode only the first one counts. */
  const take = (files: File[]) => {
    if (files.length === 0) return;
    if (multiple) onFiles(files);
    else onFiles([files[0]]);
  };

  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    take(Array.from(event.dataTransfer.files));
  };

  return (
    <div
      {...rest}
      className={cx(s.dropzone, className)}
      data-dragging={dragging || undefined}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      onDragOver={(event) => {
        event.preventDefault(); // without this the browser opens the file instead
        if (!disabled) setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={drop}
    >
      <Button
        ref={ref}
        variant="outline"
        disabled={disabled}
        aria-describedby={describedBy}
        onClick={openPicker}
      >
        {buttonText}
      </Button>
      {hintText && <p className={s.hint}>{hintText}</p>}
      <input
        ref={input}
        type="file"
        hidden
        tabIndex={-1}
        accept={accept}
        multiple={multiple}
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = ''; // so picking the same file again still fires
          take(files);
        }}
      />
    </div>
  );
});

/* --------------------------------------------------------------------- list */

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

export interface FileItemProps<R = unknown> {
  item: UploadItem<R>;
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  labels?: Partial<FileListLabels>;
}

/** Icon in front of the state text. Only the two end states have one, so they are not told apart by colour alone. */
const stateIcon: Record<UploadStatus, ReactNode> = {
  queued: null,
  uploading: null,
  done: <CompleteFillIcon size={16} />,
  error: <AttentionFillIcon size={16} />,
};

/** The state of a file as words: "Waiting", "Uploading 40%", "Uploaded", "Failed: reason". */
function stateText(item: UploadItem, percent: number, text: FileListLabels): string {
  switch (item.status) {
    case 'queued':
      return text.queued;
    case 'uploading':
      return text.uploading(percent);
    case 'done':
      return text.done;
    case 'error':
      if (item.error) return `${text.error}: ${item.error}`;
      return text.error;
  }
}

/** One file: name, size, state in words, progress, and remove / retry buttons. */
export function FileItem<R>({ item, onRemove, onRetry, labels }: FileItemProps<R>) {
  const text = { ...defaultFileListLabels, ...labels };
  const percent = Math.round(item.progress * 100);
  return (
    <li className={s.item}>
      <div className={s.info}>
        <p className={s.name}>{item.name}</p>
        <p className={s.meta}>
          <span>{formatBytes(item.file.size)}</span>
          <span className={s.state[item.status]}>
            {stateIcon[item.status]}
            {stateText(item, percent, text)}
          </span>
        </p>
      </div>
      <div className={s.actions}>
        {item.status === 'error' && onRetry && (
          <IconButton
            icon={<UpdateIcon />}
            aria-label={text.retry(item.name)}
            onClick={() => onRetry(item.id)}
          />
        )}
        {onRemove && (
          <IconButton
            icon={<CloseIcon />}
            aria-label={text.remove(item.name)}
            onClick={() => onRemove(item.id)}
          />
        )}
      </div>
      {item.status === 'uploading' && (
        <div
          className={s.track}
          role="progressbar"
          aria-label={text.progress(item.name)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className={s.fill} style={{ transform: `scaleX(${item.progress})` }} />
        </div>
      )}
    </li>
  );
}

export interface FileListProps<R = unknown> extends Omit<
  ComponentPropsWithoutRef<'ul'>,
  'children'
> {
  items: UploadItem<R>[];
  onRemove?: (id: string) => void;
  onRetry?: (id: string) => void;
  labels?: Partial<FileListLabels>;
}

/** The files, in the order they were added. Renders nothing when empty. */
export function FileList<R>({
  items,
  onRemove,
  onRetry,
  labels,
  className,
  ...rest
}: FileListProps<R>) {
  if (!items.length) return null;
  return (
    <ul className={cx(s.list, className)} {...rest}>
      {items.map((item) => (
        <FileItem key={item.id} item={item} onRemove={onRemove} onRetry={onRetry} labels={labels} />
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- assembled */

const missingUpload: Uploader<never> = () =>
  Promise.reject(new Error('FileUpload needs an `upload` function or a `controller`.'));

export interface FileUploadAnnouncements {
  done: (name: string) => string;
  error: (name: string) => string;
  removed: (name: string) => string;
}

const defaultAnnouncements: FileUploadAnnouncements = {
  done: (name) => `${name} uploaded.`,
  error: (name) => `${name} failed to upload.`,
  removed: (name) => `${name} removed.`,
};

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
  const say = { ...defaultAnnouncements, ...announcements };
  // The built-in queue always exists (hooks cannot be conditional) but stays empty when a controller is given.
  const { onChange, ...own } = options;
  const builtIn = useFileUpload<R>({
    upload: upload ?? missingUpload,
    maxFiles: multiple ? maxFiles : undefined,
    onChange: controller ? undefined : onChange,
    ...own,
  });
  const uploader = controller ?? builtIn;
  const changed = useRef(onChange);
  changed.current = onChange;
  // With a controller, report its items the same way the built-in queue reports its own.
  let external: UploadItem<R>[] | undefined;
  if (controller) external = controller.items;
  useEffect(() => {
    if (external && changed.current) changed.current(external);
  }, [external]);
  const button = useRef<HTMLButtonElement | null>(null);
  const [announcement, setAnnouncement] = useState('');

  // Tell screen readers when a file finishes or fails. Percentages are not read out: too noisy.
  const seen = useRef(new Map<string, string>());
  useEffect(() => {
    for (const item of uploader.items) {
      const before = seen.current.get(item.id);
      if (before !== item.status) {
        if (item.status === 'done') setAnnouncement(say.done(item.name));
        if (item.status === 'error') setAnnouncement(say.error(item.name));
        seen.current.set(item.id, item.status);
      }
    }
    // `say` is rebuilt every render; only the items matter here.
  }, [uploader.items]);

  const remove = (id: string) => {
    const item = uploader.items.find((entry) => entry.id === id);
    uploader.remove(id);
    if (item) setAnnouncement(say.removed(item.name));
    // The removed row's button is gone: move focus to the choose button instead of losing it.
    if (button.current) button.current.focus();
  };

  // A disabled upload shows its files but offers no remove or retry buttons.
  const actions = disabled ? {} : { remove, retry: uploader.retry };

  return (
    <Fieldset
      legend={label}
      description={description}
      error={error}
      required={required}
      requiredLabel={requiredLabel}
      className={className}
    >
      <div className={s.body}>
        <FileDropzone
          ref={mergeRefs(button, buttonRef)}
          accept={options.accept}
          multiple={multiple}
          disabled={disabled}
          invalid={Boolean(error)}
          buttonLabel={buttonLabel}
          hint={hint}
          onFiles={(files) => {
            if (multiple) uploader.add(files);
            else uploader.add(files.slice(0, 1), { replace: true });
          }}
        />
        {uploader.rejections.length > 0 && (
          <ul className={s.messages} role="alert">
            {uploader.rejections.map((rejection) => (
              <li key={`${rejection.reason}-${rejection.name}`}>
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
        <VisuallyHidden role="status">{announcement}</VisuallyHidden>
      </div>
    </Fieldset>
  );
}
