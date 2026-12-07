import { useEffect, useRef } from 'react';
import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { ToneIcon } from '../tone/ToneIcon';
import * as s from './Suggestion.css';
import { UndoButton } from './UndoButton';

export type SuggestionStatus = 'pending' | 'accepted' | 'dismissed';

export interface SuggestionActionsProps {
  status: SuggestionStatus;
  onAccept: () => void;
  onDismiss: () => void;
  /** With it, a decided suggestion can be taken back to `pending`. */
  onUndo?: () => void;
  /**
   * The row comes up into its place and the tick of "Applied" pops: for a decision made while
   * the person is looking, not for one that was made before the page opened.
   */
  moving?: boolean;
}

/** Under a suggestion: "Apply" and "Dismiss" while it waits, then what was decided and "Undo". */
export function SuggestionActions({
  status,
  onAccept,
  onDismiss,
  onUndo,
  moving = false,
}: SuggestionActionsProps) {
  const { suggestion } = useMessages();

  let row = s.actions;
  let tick;
  if (moving) {
    row = cx(s.actions, enter.rise);
    tick = enter.pop;
  }

  // The buttons of one state go away when another is chosen, and the focus with them. After
  // a press here it moves to the first button of the new row (Undo, or Apply), or to the row
  // itself when there is none; left alone, it would fall back to the top of the page.
  const rowRef = useRef<HTMLDivElement>(null);
  const pressedHere = useRef(false);
  useEffect(() => {
    if (!pressedHere.current) return;
    pressedHere.current = false;
    const element = rowRef.current;
    if (!element) return;
    const next = element.querySelector<HTMLButtonElement>('button') ?? element;
    next.focus();
  }, [status]);

  const press = (decide?: () => void) => () => {
    pressedHere.current = true;
    decide?.();
  };
  const handleAccept = press(onAccept);
  const handleDismiss = press(onDismiss);
  let handleUndo;
  if (onUndo) handleUndo = press(onUndo);

  let content = (
    <>
      <Button variant="outline" size="sm" onClick={handleAccept}>
        {suggestion.accept}
      </Button>
      <Button variant="text" size="sm" onClick={handleDismiss}>
        {suggestion.dismiss}
      </Button>
    </>
  );
  if (status === 'accepted') {
    content = (
      <>
        <p className={s.outcome.accepted} role="status">
          <ToneIcon tone="success" className={tick} />
          {suggestion.accepted}
        </p>
        <UndoButton onUndo={handleUndo} />
      </>
    );
  }
  if (status === 'dismissed') {
    content = (
      <>
        <p className={s.outcome.dismissed} role="status">
          {suggestion.dismissed}
        </p>
        <UndoButton onUndo={handleUndo} />
      </>
    );
  }

  // Each state has a row of its own (`key`), so the row appears anew when the state changes.
  return (
    <div key={status} ref={rowRef} tabIndex={-1} className={row}>
      {content}
    </div>
  );
}
