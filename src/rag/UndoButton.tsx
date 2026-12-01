import { Button } from '../button/Button';
import { useMessages } from '../locale/LocaleContext';

export interface UndoButtonProps {
  /** Left out, there is no button. */
  onUndo?: () => void;
}

/** "Undo" beside a decided suggestion. */
export function UndoButton({ onUndo }: UndoButtonProps) {
  const { suggestion } = useMessages();
  if (!onUndo) return null;

  return (
    <Button variant="text" size="sm" onClick={onUndo}>
      {suggestion.undo}
    </Button>
  );
}
