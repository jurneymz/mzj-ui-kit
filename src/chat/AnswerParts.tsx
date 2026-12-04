import { memo, type ReactNode } from 'react';
import type { AnswerPart } from './answer';
import { AnswerText } from './AnswerText';
import { ToolCall } from './ToolCall';

export interface AnswerPartsProps {
  /** The pieces of the answer, from `applyAnswerEvent`. */
  parts: AnswerPart[];
  /**
   * The words for a tool, for the person reading: `search_guide` → "Searching the guide".
   * Default: the name as it came. Give the same function every time (define it outside the
   * component, or with `useCallback`), or every piece is drawn again on every render.
   */
  toolLabel?: (name: string) => ReactNode;
  /**
   * Draws the text another way, for example through a Markdown parser inside `Prose`.
   * Default: one paragraph for each block of text between empty lines. The same function every
   * time, as for `toolLabel`.
   */
  renderText?: (text: string) => ReactNode;
}

interface PartProps extends Omit<AnswerPartsProps, 'parts'> {
  part: AnswerPart;
}

/**
 * One piece. Drawn again only when the piece itself changes: while text arrives, the pieces
 * before it (and their tool calls, their parsed Markdown) are left alone.
 */
const Part = memo(function Part({ part, toolLabel, renderText }: PartProps) {
  if (part.kind === 'tool') {
    let name: ReactNode = part.name;
    if (toolLabel) name = toolLabel(part.name);

    return (
      <ToolCall name={name} status={part.status}>
        {part.detail}
      </ToolCall>
    );
  }

  if (renderText) return renderText(part.text);
  return <AnswerText text={part.text} />;
});

/**
 * Draws an answer piece by piece, in the order the pieces arrived: text, and a `ToolCall` for each
 * tool. Put it inside a `Message`. It shows what it is given and keeps no state.
 */
export function AnswerParts({ parts, toolLabel, renderText }: AnswerPartsProps) {
  return parts.map((part, index) => (
    // Pieces are only ever added at the end, so the position is a safe key.
    <Part key={index} part={part} toolLabel={toolLabel} renderText={renderText} />
  ));
}
