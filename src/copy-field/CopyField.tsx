import { useId, useRef, type FocusEvent } from 'react';
import { CheckIcon, CopyIcon } from '../icons';
import { useCopy } from '../hooks/useCopy';
import * as s from './CopyField.css';
import { useMessages } from '../locale/LocaleContext';

export interface CopyFieldProps {
  label: string;
  value: string;
  /** Accessible name of the copy button. */
  copyLabel?: string;
  /** Announced and shown after a successful copy. */
  copiedMessage?: string;
  onCopy?: (value: string) => void;
}

/** Read-only value with a copy button. The result of copying is shown as text, not colour alone. */
export function CopyField({ label, value, copyLabel, copiedMessage, onCopy }: CopyFieldProps) {
  const id = useId();
  const messages = useMessages();
  const copyName = copyLabel ?? messages.copy.button;
  const copiedText = copiedMessage ?? messages.copy.copied;
  const input = useRef<HTMLInputElement>(null);
  const { copied, copy } = useCopy();

  const handleCopy = async () => {
    const done = await copy(value);
    if (done) {
      onCopy?.(value);
      return;
    }
    // Clipboard blocked: leave the text selected so Ctrl/Cmd+C works.
    if (input.current) input.current.select();
  };

  // Focusing the field selects the whole link, ready for Ctrl/Cmd+C.
  const selectAll = (event: FocusEvent<HTMLInputElement>) => event.currentTarget.select();

  // The icon turns into a tick for a moment after copying.
  let icon = <CopyIcon />;
  if (copied) icon = <CheckIcon />;

  return (
    <div className={s.root}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <div className={s.control}>
        <input ref={input} id={id} className={s.input} value={value} readOnly onFocus={selectAll} />
        <button type="button" className={s.copy} aria-label={copyName} onClick={handleCopy}>
          {icon}
        </button>
      </div>
      <p className={s.status} role="status">
        {copied ? copiedText : ''}
      </p>
    </div>
  );
}
