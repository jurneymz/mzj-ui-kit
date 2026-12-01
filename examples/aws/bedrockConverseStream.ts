/**
 * An adapter: the one file that knows what Amazon Bedrock sends.
 * Copy it into the app (it is not part of the package, so the package needs no AWS SDK).
 *
 * It turns the events of Bedrock `ConverseStream` into the `AnswerEvent`s of mzj-ui-kit. The screen
 * and the components never see a Bedrock event; when the backend changes (AgentCore, a Lambda that
 * sends its own events, another model), this file and its test are what change.
 *
 * Checked in November 2026: the field names and the values of `stopReason` against the Bedrock API
 * reference, and `BedrockStreamEvent` against the types of `@aws-sdk/client-bedrock-runtime`
 * 3.1181.0 (the SDK's `ConverseStreamOutput` is accepted as it is). Not run against the live
 * service.
 */
import type { AnswerEvent } from '../../src/chat/answer.ts'; // in an app: from 'mzj-ui-kit'

/** The part of a `ConverseStream` event this adapter reads. The SDK type `ConverseStreamOutput` fits. */
export interface BedrockStreamEvent {
  contentBlockStart?: {
    contentBlockIndex?: number;
    start?: {
      toolUse?: { toolUseId?: string; name?: string };
      /** A tool that Bedrock ran itself has finished. */
      toolResult?: { toolUseId?: string; status?: 'success' | 'error' };
    };
  };
  contentBlockDelta?: { contentBlockIndex?: number; delta?: { text?: string } };
  messageStop?: { stopReason?: string };
  internalServerException?: unknown;
  modelStreamErrorException?: unknown;
  serviceUnavailableException?: unknown;
  throttlingException?: unknown;
  validationException?: unknown;
}

const ERRORS = [
  'internalServerException',
  'modelStreamErrorException',
  'serviceUnavailableException',
  'throttlingException',
  'validationException',
] as const;

/** The model stopped to wait for the results of its tools: the answer goes on in the next request. */
const WAITING_FOR_TOOLS = 'tool_use';
/** The model gave something that cannot be used: the answer broke off. */
const BROKEN = ['malformed_model_output', 'malformed_tool_use'];

function isError(event: BedrockStreamEvent) {
  return ERRORS.some((name) => event[name] !== undefined);
}

/** One Bedrock event → the events for the screen (none for what the screen does not show). */
export function toAnswerEvents(event: BedrockStreamEvent): AnswerEvent[] {
  if (isError(event)) return [{ type: 'error' }];

  const tool = event.contentBlockStart?.start?.toolUse;
  if (tool?.toolUseId && tool.name) {
    return [{ type: 'toolStart', id: tool.toolUseId, name: tool.name }];
  }

  const result = event.contentBlockStart?.start?.toolResult;
  if (result?.toolUseId) {
    return [{ type: 'toolEnd', id: result.toolUseId, failed: result.status === 'error' }];
  }

  const text = event.contentBlockDelta?.delta?.text;
  if (text) return [{ type: 'text', text }];

  const stopReason = event.messageStop?.stopReason;
  if (stopReason && BROKEN.includes(stopReason)) return [{ type: 'error' }];
  // Every other reason ends the answer as it stands: end_turn, stop_sequence, max_tokens,
  // guardrail_intervened, content_filtered, model_context_window_exceeded.
  if (stopReason && stopReason !== WAITING_FOR_TOOLS) return [{ type: 'done' }];

  return [];
}

/**
 * A tool of the app's own: the app runs it and sends the result back. When it has the result, it
 * tells the screen with this. (A tool that Bedrock runs itself ends through `toAnswerEvents`.)
 */
export function toToolEndEvent(toolUseId: string, detail: string, failed = false): AnswerEvent {
  return { type: 'toolEnd', id: toolUseId, detail, failed };
}
