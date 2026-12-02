/**
 * An adapter for a frontend built on the AWS template "Fullstack solution template for AgentCore"
 * (github.com/awslabs/fullstack-solution-template-for-agentcore). Copy it into the app with its test.
 *
 * In that template the browser does not use an AWS SDK. It calls AgentCore Runtime with `fetch`
 * and a Cognito token, reads the answer as server-sent events, and a parser for the agent's
 * framework (Strands, LangGraph, AG-UI, Claude Agent SDK) turns every line into one `StreamEvent`
 * (`frontend/src/lib/agentcore-client/types.ts`). This file is the step after that:
 *
 *   client.invoke(question, sessionId, token, (event) => toAnswerEvents(event).forEach(send));
 *
 * `StreamEvent` below is a copy of the template's type as it was in November 2026. In the app,
 * import the template's own type instead, so a change there fails to compile here.
 */
import type { AnswerEvent } from '../../src/chat/answer.ts'; // in an app: from 'mzj-ui-kit'

/** What the parsers of the template emit. */
export type StreamEvent =
  | { type: 'text'; content: string }
  | { type: 'tool_use_start'; toolUseId: string; name: string }
  | { type: 'tool_use_delta'; toolUseId: string; input: string }
  | { type: 'tool_result'; toolUseId: string; result: string }
  | { type: 'message'; role: string; content: unknown[] }
  | { type: 'result'; stopReason: string }
  | { type: 'lifecycle'; event: string }
  | { type: 'error'; code: number; message: string; retryable?: boolean }
  | { type: 'meta'; agentDeployedAt: string };

/** One event of the template → the events for the screen (none for what the screen does not show). */
export function toAnswerEvents(event: StreamEvent): AnswerEvent[] {
  switch (event.type) {
    case 'text':
      return [{ type: 'text', text: event.content }];
    case 'tool_use_start':
      return [{ type: 'toolStart', id: event.toolUseId, name: event.name }];
    case 'tool_result':
      // The agent ran the tool inside AgentCore: its result is the end of the tool call.
      return [{ type: 'toolEnd', id: event.toolUseId, detail: event.result }];
    case 'result':
      return [{ type: 'done' }];
    case 'error':
      return [{ type: 'error' }];
    // What the tool was asked (it arrives in pieces), whole messages, the loop starting, the
    // deploy time: nothing the answer shows.
    case 'tool_use_delta':
    case 'message':
    case 'lifecycle':
    case 'meta':
      return [];
  }
}
