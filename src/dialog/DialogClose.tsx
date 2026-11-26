import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import * as s from './Dialog.css';
import { useDialog } from './DialogContext';
import { useMessages } from '../locale/LocaleContext';

export interface DialogCloseProps {
  label?: string;
}

/** Round close button pinned to the top-right corner. */
export function DialogClose({ label }: DialogCloseProps) {
  const { close } = useDialog('DialogClose');
  const messages = useMessages();
  return (
    <IconButton
      className={s.close}
      aria-label={label ?? messages.dialog.close}
      onClick={close}
      icon={<CloseIcon />}
    />
  );
}
