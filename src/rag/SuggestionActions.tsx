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

  // Each state has a row of its own (`key`), so the row appears anew when the state changes.
  if (status === 'pending') {
    return (
      <div key="pending" className={row}>
        <Button variant="outline" size="sm" onClick={onAccept}>
          {suggestion.accept}
        </Button>
        <Button variant="text" size="sm" onClick={onDismiss}>
          {suggestion.dismiss}
        </Button>
      </div>
    );
  }

  if (status === 'accepted') {
    return (
      <div key="accepted" className={row}>
        <p className={s.outcome.accepted} role="status">
          <ToneIcon tone="success" className={tick} />
          {suggestion.accepted}
        </p>
        <UndoButton onUndo={onUndo} />
      </div>
    );
  }

  return (
    <div key="dismissed" className={row}>
      <p className={s.outcome.dismissed} role="status">
        {suggestion.dismissed}
      </p>
      <UndoButton onUndo={onUndo} />
    </div>
  );
}
