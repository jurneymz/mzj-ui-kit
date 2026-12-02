import { useCallback, useContext, useEffect, useRef } from 'react';
import {
  useController,
  useFormContext,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { FileUpload, type FileUploadProps } from '../file-upload/FileUpload';
import type { UploadItem } from '../file-upload/types';
import { GuardContext } from './guards';
import { messageOf } from './useFieldError';
import { useMessages } from '../locale/LocaleContext';

export interface RhfFileUploadProps<T extends FieldValues, R> extends Omit<
  FileUploadProps<R>,
  'error' | 'onChange' | 'buttonRef'
> {
  name: FieldPath<T>;
  /** Rules for the value (the array of results). Not needed when the form uses a resolver. */
  rules?: RegisterOptions<T, FieldPath<T>>;
  /** Shown if the form is submitted while a file is still uploading. */
  uploadingMessage?: string;
  /** Shown if the form is submitted while a file is in the failed state. */
  failedMessage?: string;
  onChange?: (items: UploadItem<R>[]) => void;
}

/**
 * `FileUpload` whose form value is the array of results of the files that finished uploading
 * (with `createS3Uploader`: key, url, name, size, contentType of each).
 * Inside `Form`, the form cannot be submitted while a file is still uploading or has failed.
 * Note: `form.reset()` does not empty the list. Give the component a new `key` to start over.
 */
export function RhfFileUpload<T extends FieldValues = FieldValues, R = unknown>({
  name,
  rules,
  uploadingMessage,
  failedMessage,
  onChange,
  ...rest
}: RhfFileUploadProps<T, R>) {
  const { control, clearErrors } = useFormContext<T>();
  const messages = useMessages();
  const stillUploading = uploadingMessage ?? messages.fileUpload.stillUploading;
  const hasFailed = failedMessage ?? messages.fileUpload.hasFailed;
  const guards = useContext(GuardContext);
  const state = useRef<UploadItem<R>[]>([]);
  const { field, fieldState } = useController({ control, name, rules });

  const blocked = useCallback(() => {
    const statuses = state.current.map((item) => item.status);
    if (statuses.includes('queued')) return stillUploading;
    if (statuses.includes('uploading')) return stillUploading;
    if (statuses.includes('error')) return hasFailed;
    return undefined;
  }, [stillUploading, hasFailed]);

  useEffect(() => {
    if (!guards) return; // used outside `Form`: nothing to register with
    guards.set(name, blocked);
    return () => void guards.delete(name);
  }, [guards, name, blocked]);

  const handleChange = (items: UploadItem<R>[]) => {
    state.current = items;
    // Drop the "still uploading" message once it is no longer true.
    const guardShown = fieldState.error !== undefined && fieldState.error.type === 'guard';
    if (guardShown) {
      if (!blocked()) clearErrors(name);
    }

    // The form value is the results of the finished files. Only report it when it really changed.
    const done = items.filter((item) => item.status === 'done').map((item) => item.result as R);
    const previous = field.value ?? [];
    if (JSON.stringify(done) !== JSON.stringify(previous)) field.onChange(done);
    onChange?.(items);
  };

  return (
    <FileUpload<R>
      {...rest}
      buttonRef={field.ref}
      error={messageOf(fieldState.error, messages.field.invalid)}
      onChange={handleChange}
    />
  );
}
