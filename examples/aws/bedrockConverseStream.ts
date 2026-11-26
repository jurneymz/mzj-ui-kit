/**
 * An adapter: the one file that knows what Amazon Bedrock sends.
 * Copy it into the app (it is not part of the package, so the package needs no AWS SDK).
 *
 * It turns the events of Bedrock `ConverseStream` into the `AnswerEvent`s of mzj-ui-kit. The screen
 * and the components never see a Bedrock event; when the backend changes (AgentCore, a Lambda that
 * sends its own events, another model), this file and its test are what change.
 *
 * Field names follow the Bedrock API reference (ConverseStream). Check them against the version of
 * `@aws-sdk/client-bedrock-runtime` the app uses; the test beside this file is where a difference
 * shows first.
 */
import type { AnswerEvent } from '../../src/chat/answer.ts'; // in an app: from 'mzj-ui-kit'

/** The part of a `ConverseStream` event this adapter reads. The SDK type `ConverseStreamOutput` fits. */
export interface BedrockStreamEvent {
  contentBlockStart?: {
    contentBlockIndex?: number;
    start?: { toolUse?: { toolUseId?: string; name?: string } };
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

  const text = event.contentBlockDelta?.delta?.text;
  if (text) return [{ type: 'text', text }];

  const stopReason = event.messageStop?.stopReason;
  if (stopReason && stopReason !== WAITING_FOR_TOOLS) return [{ type: 'done' }];

  return [];
}

/**
 * With Bedrock, the app runs the tool itself and sends the result back. When it has the result, it
 * tells the screen with this.
 */
export function toToolEndEvent(toolUseId: string, detail: string, failed = false): AnswerEvent {
  return { type: 'toolEnd', id: toolUseId, detail, failed };
}
