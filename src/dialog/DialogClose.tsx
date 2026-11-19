import { IconButton } from '../button/IconButton';
import { CloseIcon } from '../icons';
import * as s from './Dialog.css';
import { useDialog } from './DialogContext';

/** Round close button pinned to the top-right corner. */
export function DialogClose({ label = 'Close' }: { label?: string }) {
  const { close } = useDialog('DialogClose');
  return <IconButton className={s.close} aria-label={label} onClick={close} icon={<CloseIcon />} />;
}
