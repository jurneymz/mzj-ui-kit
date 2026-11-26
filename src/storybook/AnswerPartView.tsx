import { ToolCall } from '../chat/ToolCall';
import * as st from './story.css';
import type { AnswerPart } from './useAssistantDemo';

export interface AnswerPartViewProps {
  part: AnswerPart;
}

/** One piece of an answer: a tool call that opens to show what it did, or a sentence. */
export function AnswerPartView({ part }: AnswerPartViewProps) {
  if (part.kind === 'tool') {
    return (
      <ToolCall name={part.name} status={part.status}>
        {part.detail}
      </ToolCall>
    );
  }
  return <p className={st.answerText}>{part.text}</p>;
}
