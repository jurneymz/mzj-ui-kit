import type { ChangeEvent, KeyboardEvent, ReactNode, SubmitEvent } from 'react';
import { Button } from '../button/Button';
import { CharacterCount } from '../form/character-count/CharacterCount';
import { Textarea } from '../form/textarea/Textarea';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { isComposing } from '../hooks/composing';
import { useControllableState } from '../hooks/useControllableState';
import * as s from './Composer.css';
import { useAutoGrow } from './useAutoGrow';

export interface ComposerProps {
  /** What is typed, when the parent keeps it. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called with the text when it is sent. The box is emptied afterwards. */
  onSend: (text: string) => void;
  /**
   * An answer is being written. The Send button becomes a Stop button (when `onStop` is given),
   * and Enter does not send.
   */
  busy?: boolean;
  onStop?: () => void;
  /** Sending is not possible right now, e.g. a file is still uploading. Typing still is. */
  sendDisabled?: boolean;
  /** Accessible name of the box. Default: "Message". */
  label?: string;
  /** Text of the buttons. Defaults: "Send", "Stop". */
  sendLabel?: ReactNode;
  stopLabel?: ReactNode;
  /** Before the box: a button to attach a file, to pick a tool. */
  tools?: ReactNode;
  /** Above the box: the files that will go with the message (an `AttachmentList`). */
  attachments?: ReactNode;
  /**
   * The longest message allowed. With it, a count shows under the box ("120 / 500"), and a
   * message that is too long cannot be sent. Typing is never cut off.
   */
  maxLength?: number;
  /** The box grows with the text up to this many lines, then scrolls. Default: 6. */
  maxRows?: number;
  className?: string;
}

/**
 * Where a message is written: a box that grows with the text, and a Send button.
 * Enter sends, Shift+Enter starts a new line. Enter that confirms Japanese input does not send.
 */
export function Composer({
  value,
  defaultValue = '',
  onChange,
  onSend,
  busy = false,
  onStop,
  sendDisabled = false,
  label,
  sendLabel,
  stopLabel,
  tools,
  attachments,
  maxLength,
  maxRows = 6,
  className,
}: ComposerProps) {
  const { chat } = useMessages();
  const [text, setText] = useControllableState(value, defaultValue, onChange);
  const box = useAutoGrow(text, maxRows);

  const tooLong = maxLength !== undefined && text.length > maxLength;
  const canSend = !busy && !sendDisabled && !tooLong && text.trim() !== '';

  const send = () => {
    if (!canSend) return;
    onSend(text.trim());
    setText('');
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.currentTarget.value);
  };
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    send();
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter') return;
    // Shift+Enter starts a new line.
    if (event.shiftKey) return;
    // While Japanese (or any IME) text is being composed, Enter confirms the conversion.
    if (isComposing(event)) return;
    event.preventDefault();
    send();
  };

  // The one button after the box: Send, or Stop while an answer is being written.
  let action = (
    <Button type="submit" aria-disabled={!canSend}>
      {sendLabel ?? chat.send}
    </Button>
  );
  const canStop = busy && onStop !== undefined;
  if (canStop) {
    action = (
      <Button variant="outline" onClick={onStop}>
        {stopLabel ?? chat.stop}
      </Button>
    );
  }

  return (
    <form className={cx(s.root, className)} onSubmit={handleSubmit}>
      {attachments}
      <div className={s.row}>
        {tools}
        <Textarea
          ref={box}
          rows={1}
          className={s.box}
          aria-label={label ?? chat.message}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        {action}
      </div>
      {maxLength !== undefined && <CharacterCount count={text.length} max={maxLength} />}
    </form>
  );
}
