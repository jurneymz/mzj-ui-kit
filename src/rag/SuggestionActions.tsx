import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';
import { ToneIcon } from '../tone/ToneIcon';
import * as s from './Suggestion.css';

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

  let outcome = suggestion.dismissed;
  let icon = <ToneIcon tone="info" />;
  if (status === 'accepted') {
    outcome = suggestion.accepted;
    icon = <ToneIcon tone="success" />;
  }

  return (
    <div className={s.actions}>
      <p className={s.outcome} role="status">
        {icon}
        {outcome}
      </p>
      {onUndo && (
        <Button variant="text" size="sm" onClick={onUndo}>
          {suggestion.undo}
        </Button>
      )}
    </div>
  );
}
