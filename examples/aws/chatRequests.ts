/**
 * The adapter for the other direction: what the person decided on the screen → what the server
 * receives. Copy it into the app with its test.
 *
 * The screen says what happened in its own words (`ChatDecision`) and never builds a request:
 *
 *   await client.send(new ConverseStreamCommand({ modelId, messages: [...history, toBedrockMessage(decision)] }));
 *
 * Two wire shapes are here, as examples:
 * - the user message of Amazon Bedrock `Converse` (a question, or the result of an approval that the
 *   model asked for as a tool). Checked in November 2026 against the Bedrock API reference
 *   (ToolResultBlock) and the types of `@aws-sdk/client-bedrock-runtime` 3.1181.0: a
 *   `BedrockUserMessage` is accepted where the SDK asks for a `Message`. `status` is only read by
 *   some models. Not run against the live service.
 * - a rating sent to the app's own API. That shape is made up: replace it with the real one.
 */

/** What the person can decide in the conversation. A decision that is not complete cannot be written. */
export type ChatDecision =
  | { kind: 'ask'; text: string }
  /** `toolUseId`: the id of the tool call that asked for the approval. */
  | { kind: 'approve'; toolUseId: string }
  | { kind: 'reject'; toolUseId: string }
  | { kind: 'rate'; answerId: string; rating: 'helpful' }
  /** "Not helpful" always comes with the reason field, even when it was left empty. */
  | { kind: 'rate'; answerId: string; rating: 'notHelpful'; reason: string };

export type MessageDecision = Exclude<ChatDecision, { kind: 'rate' }>;
export type RatingDecision = Extract<ChatDecision, { kind: 'rate' }>;

/* What Amazon Bedrock receives */

export interface BedrockToolResult {
  toolUseId: string;
  content: { text: string }[];
  status: 'success' | 'error';
}
export interface BedrockUserMessage {
  role: 'user';
  content: ({ text: string } | { toolResult: BedrockToolResult })[];
}

/** What the model is told when the person approved or refused. */
const APPROVED = 'The person approved. Go ahead.';
const REJECTED = 'The person refused. Do not do it.';

export function toBedrockMessage(decision: MessageDecision): BedrockUserMessage {
  if (decision.kind === 'ask') return { role: 'user', content: [{ text: decision.text }] };

  let text = APPROVED;
  if (decision.kind === 'reject') text = REJECTED;

  // A refusal is an answer, not a failure of the tool: the status stays `success`.
  const toolResult: BedrockToolResult = {
    toolUseId: decision.toolUseId,
    content: [{ text }],
    status: 'success',
  };
  return { role: 'user', content: [{ toolResult }] };
}

/** The check of the contract. In an app this comes from the schema of the API (zod, OpenAPI). */
export function isBedrockUserMessage(value: unknown): value is BedrockUserMessage {
  if (typeof value !== 'object' || value === null) return false;
  const message = value as { role?: unknown; content?: unknown };
  if (message.role !== 'user' || !Array.isArray(message.content)) return false;
  if (message.content.length === 0) return false;
  return message.content.every(isBedrockBlock);
}

function isBedrockBlock(value: unknown) {
  if (typeof value !== 'object' || value === null) return false;
  const block = value as { text?: unknown; toolResult?: Partial<BedrockToolResult> };
  if (typeof block.text === 'string') return block.text !== '';
  const result = block.toolResult;
  if (!result || typeof result.toolUseId !== 'string' || result.toolUseId === '') return false;
  if (result.status !== 'success' && result.status !== 'error') return false;
  return Array.isArray(result.content) && result.content.length > 0;
}

/* What the app's own API receives for a rating (made up) */

export interface RatingRequest {
  answer_id: string;
  score: 1 | -1;
  comment: string | null;
}

export function toRatingRequest(decision: RatingDecision): RatingRequest {
  if (decision.rating === 'helpful') {
    return { answer_id: decision.answerId, score: 1, comment: null };
  }
  return { answer_id: decision.answerId, score: -1, comment: decision.reason || null };
}

export function isRatingRequest(value: unknown): value is RatingRequest {
  if (typeof value !== 'object' || value === null) return false;
  const request = value as Partial<RatingRequest>;
  if (typeof request.answer_id !== 'string' || request.answer_id === '') return false;
  if (request.score !== 1 && request.score !== -1) return false;
  return request.comment === null || typeof request.comment === 'string';
}
