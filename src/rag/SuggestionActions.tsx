import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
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
}

/** Under a suggestion: "Apply" and "Dismiss" while it waits, then what was decided and "Undo". */
export function SuggestionActions({ status, onAccept, onDismiss, onUndo }: SuggestionActionsProps) {
  const { suggestion } = useMessages();

  if (status === 'pending') {
    return (
      <div className={s.actions}>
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
      <div className={s.actions}>
        <p className={s.outcome.accepted} role="status">
          <ToneIcon tone="success" />
          {suggestion.accepted}
        </p>
        <UndoButton onUndo={onUndo} />
      </div>
    );
  }

  return (
    <div className={s.actions}>
      <p className={s.outcome.dismissed} role="status">
        {suggestion.dismissed}
      </p>
      <UndoButton onUndo={onUndo} />
    </div>
  );
}
