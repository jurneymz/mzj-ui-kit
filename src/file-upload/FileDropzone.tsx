import {
  forwardRef,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type DragEvent,
  type ReactNode,
} from 'react';
import { Button } from '../button/Button';
import { cx } from '../theme/cx';
import * as s from './FileUpload.css';
import { useMessages } from '../locale/LocaleContext';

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

  // Default wording comes from the locale and depends on whether one file or several are allowed.
  const { fileUpload } = useMessages();
  const defaults = multiple
    ? { button: fileUpload.chooseMany, hint: fileUpload.dropMany }
    : { button: fileUpload.chooseOne, hint: fileUpload.dropOne };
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

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault(); // without this the browser opens the file instead
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    // Moving onto a child also fires "leave"; only react when the pointer left the whole area.
    const stillInside = event.currentTarget.contains(event.relatedTarget as Node | null);
    if (!stillInside) setDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    take(Array.from(event.dataTransfer.files));
  };

  const handlePick = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = ''; // so picking the same file again still fires
    take(files);
  };

  return (
    <div
      {...rest}
      className={cx(s.dropzone, className)}
      data-dragging={dragging || undefined}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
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
        onChange={handlePick}
      />
    </div>
  );
});
