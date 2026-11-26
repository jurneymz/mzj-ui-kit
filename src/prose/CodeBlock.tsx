import { IconButton } from '../button/IconButton';
import { CheckIcon, CopyIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { useCopy } from '../theme/useCopy';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './CodeBlock.css';

export interface CodeBlockProps {
  /** The code, as text. Line breaks and spaces are kept. */
  code: string;
  /** Shown above the code: "SQL", "JSON", a file name. */
  language?: string;
  className?: string;
}

/**
 * A block of code with a copy button. Long lines scroll sideways instead of wrapping, so the code
 * keeps its shape. It does not colour the syntax.
 */
export function CodeBlock({ code, language, className }: CodeBlockProps) {
  const { codeBlock } = useMessages();
  const { copied, copy } = useCopy();
  const name = language ?? codeBlock.code;

  const handleCopy = () => void copy(code);

  // The icon turns into a tick for a moment after copying.
  let icon = <CopyIcon />;
  if (copied) icon = <CheckIcon />;

  return (
    <div className={cx(s.root, className)}>
      <div className={s.header}>
        <span className={s.language}>{name}</span>
        <IconButton variant="ghost" aria-label={codeBlock.copy} icon={icon} onClick={handleCopy} />
        <VisuallyHidden role="status">{copied && codeBlock.copied}</VisuallyHidden>
      </div>
      {/* A scrolling region must be reachable by keyboard, which is why the code can be focused. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre className={s.code} tabIndex={0} aria-label={name}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
