import { useEffect, useId, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from '../icons';
import * as s from './CopyField.css';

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
export function CopyField({
  label,
  value,
  copyLabel = 'Copy link',
  copiedMessage = 'Copied',
  onCopy,
}: CopyFieldProps) {
  const id = useId();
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
      input.current?.select(); // clipboard blocked: leave the text selected so Ctrl/Cmd+C works
      return;
    }
    setCopied(true);
    onCopy?.(value);
  };

  return (
    <div className={s.field}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <div className={s.control}>
        <input
          ref={input}
          id={id}
          className={s.input}
          value={value}
          readOnly
          onFocus={(e) => e.currentTarget.select()}
        />
        <button type="button" className={s.copy} aria-label={copyLabel} onClick={copy}>
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <p className={s.status} role="status">
        {copied ? copiedMessage : ''}
      </p>
    </div>
  );
}
