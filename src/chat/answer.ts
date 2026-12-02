import type { ToolCallStatus } from './ToolCall';

/**
 * The shape of an answer as the screen sees it. Nothing here knows a server, a model or a cloud:
 * an adapter (one file in the app) turns what the backend sends into `AnswerEvent`s, and
 * `applyAnswerEvent` turns those into an `Answer` that `AnswerParts` draws.
 */

/** One piece of an answer, in the order it appeared: something said, or a tool that was used. */
export type AnswerPart =
  | { kind: 'text'; text: string }
  | { kind: 'tool'; id: string; name: string; detail?: string; status: ToolCallStatus };

export type AnswerStatus = 'writing' | 'done' | 'failed';

/** What an answer cost, when the backend says so. */
export interface AnswerUsage {
  inputTokens: number;
  outputTokens: number;
}

export interface Answer {
  parts: AnswerPart[];
  status: AnswerStatus;
  /** Added up over the answer. Absent until the backend sends a `usage` event. */
  usage?: AnswerUsage;
}

/** What can happen to an answer while it is written. The only thing an adapter has to produce. */
export type AnswerEvent =
  /** More text arrived. It is added to the text being written. */
  | { type: 'text'; text: string }
  /**
   * A tool started. `id` tells its end apart from the end of another. `detail` is what to show when
   * the row is opened, if it is known already (what was asked of the tool).
   */
  | { type: 'toolStart'; id: string; name: string; detail?: string }
  /** A tool ended. `detail` is what to show when the row is opened. */
  | { type: 'toolEnd'; id: string; detail?: string; failed?: boolean }
  /** Tokens used so far in this answer. Several of these add up (one for each call of the model). */
  | { type: 'usage'; inputTokens: number; outputTokens: number }
  /** The answer is complete, or the person stopped it. */
  | { type: 'done' }
  /** The answer broke off. */
  | { type: 'error' };

/** An answer of which nothing has arrived yet. */
export const emptyAnswer: Answer = { parts: [], status: 'writing' };

function addText(parts: AnswerPart[], text: string): AnswerPart[] {
  const last = parts[parts.length - 1];
  if (last === undefined) return [...parts, { kind: 'text', text }];
  if (last.kind !== 'text') return [...parts, { kind: 'text', text }];
  return [...parts.slice(0, -1), { kind: 'text', text: last.text + text }];
}

function endTool(parts: AnswerPart[], id: string, detail?: string, failed = false): AnswerPart[] {
  let status: ToolCallStatus = 'done';
  if (failed) status = 'failed';

  return parts.map((part) => {
    if (part.kind !== 'tool') return part;
    if (part.id !== id) return part;
    return { ...part, status, detail: detail ?? part.detail };
  });
}

/** A tool that was still running when the answer ended did not finish. */
function failRunningTools(parts: AnswerPart[]): AnswerPart[] {
  return parts.map((part) => {
    if (part.kind !== 'tool') return part;
    if (part.status !== 'running') return part;
    return { ...part, status: 'failed' };
  });
}

function addUsage(before: AnswerUsage | undefined, more: AnswerUsage): AnswerUsage {
  if (!before) return { inputTokens: more.inputTokens, outputTokens: more.outputTokens };
  return {
    inputTokens: before.inputTokens + more.inputTokens,
    outputTokens: before.outputTokens + more.outputTokens,
  };
}

/**
 * The answer after one event. It does not change the answer it is given, so it works as a reducer:
 * `useReducer(applyAnswerEvent, emptyAnswer)`, or inside a store.
 */
export function applyAnswerEvent(answer: Answer, event: AnswerEvent): Answer {
  switch (event.type) {
    case 'text':
      return { ...answer, parts: addText(answer.parts, event.text) };
    case 'toolStart':
      return {
        ...answer,
        parts: [
          ...answer.parts,
          {
            kind: 'tool',
            id: event.id,
            name: event.name,
            detail: event.detail,
            status: 'running',
          },
        ],
      };
    case 'toolEnd':
      return { ...answer, parts: endTool(answer.parts, event.id, event.detail, event.failed) };
    case 'usage':
      return { ...answer, usage: addUsage(answer.usage, event) };
    case 'done':
      return { ...answer, parts: failRunningTools(answer.parts), status: 'done' };
    case 'error':
      return { ...answer, parts: failRunningTools(answer.parts), status: 'failed' };
  }
}

/** The text of an answer without its tool calls: what "Copy" puts on the clipboard. */
export function answerText(answer: Answer): string {
  const texts: string[] = [];
  for (const part of answer.parts) if (part.kind === 'text') texts.push(part.text);
  return texts.join('\n\n');
}

const EVENT_TYPES = ['text', 'toolStart', 'toolEnd', 'usage', 'done', 'error'];

/**
 * Checks that a value is an `AnswerEvent`. For the test of an adapter: whatever the backend sends,
 * what the adapter gives must pass this.
 */
export function isAnswerEvent(value: unknown): value is AnswerEvent {
  if (typeof value !== 'object') return false;
  if (value === null) return false;
  const event = value as Record<string, unknown>;
  if (typeof event.type !== 'string') return false;
  if (!EVENT_TYPES.includes(event.type)) return false;
  if (event.type === 'text') return typeof event.text === 'string';
  if (event.type === 'toolStart')
    return typeof event.id === 'string' && typeof event.name === 'string';
  if (event.type === 'toolEnd') return typeof event.id === 'string';
  if (event.type === 'usage') {
    return typeof event.inputTokens === 'number' && typeof event.outputTokens === 'number';
  }
  return true;
}
