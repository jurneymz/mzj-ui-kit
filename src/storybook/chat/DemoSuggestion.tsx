import type { ReactNode } from 'react';
import { Suggestion } from '../../rag/Suggestion';
import type { SuggestionStatus } from '../../rag/SuggestionActions';

export interface DemoSuggestionProps {
  id: string;
  title: string;
  before: string;
  after: string;
  status: SuggestionStatus;
  onDecide: (id: string, status: SuggestionStatus) => void;
  children?: ReactNode;
}

/** One suggestion of the story: it tells the story which one was decided, and how. */
export function DemoSuggestion({ id, status, onDecide, children, ...rest }: DemoSuggestionProps) {
  const handleAccept = () => onDecide(id, 'accepted');
  const handleDismiss = () => onDecide(id, 'dismissed');
  const handleUndo = () => onDecide(id, 'pending');

  return (
    <Suggestion
      {...rest}
      status={status}
      onAccept={handleAccept}
      onDismiss={handleDismiss}
      onUndo={handleUndo}
    >
      {children}
    </Suggestion>
  );
}
