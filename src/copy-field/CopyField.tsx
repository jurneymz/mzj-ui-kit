import { useEffect, useId, useRef, useState, type FocusEvent } from 'react';
import { CheckIcon, CopyIcon } from '../icons';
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
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard blocked: leave the text selected so Ctrl/Cmd+C works.
      if (input.current) input.current.select();
      return;
    }
    setCopied(true);
    onCopy?.(value);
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
        <button type="button" className={s.copy} aria-label={copyName} onClick={copy}>
          {icon}
        </button>
      </div>
      <p className={s.status} role="status">
        {copied ? copiedText : ''}
      </p>
    </div>
  );
}
