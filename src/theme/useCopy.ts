import { useEffect, useState } from 'react';

/** How long the "copied" state lasts, in milliseconds. */
const SHOWN_FOR = 2000;

/**
 * Copies text to the clipboard and remembers for two seconds that it did, so a button can turn into
 * a tick and a message can be read out. `copied` stays false when the browser refuses.
 */
export function useCopy() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), SHOWN_FOR);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // blocked by the browser: the text can still be selected and copied by hand
    }
    setCopied(true);
  };

  return { copied, copy };
}
