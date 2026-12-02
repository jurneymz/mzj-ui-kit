/**
 * The binding between mzj-ui-kit and a frontend built on the AWS template "Fullstack solution
 * template for AgentCore": the `send` that `useConversation` asks for, made from the template's
 * `AgentCoreClient`. Copy it into the app with `agentcoreStream.ts`.
 *
 *   const client = new AgentCoreClient({ runtimeArn, region, pattern: 'strands-...' });
 *   const chat = useConversation({ send: agentCoreSend(client, getSession) });
 *
 *   <MessageList>{chat.turns.map(...)}</MessageList>
 *   <Composer onSend={chat.ask} busy={chat.busy} onStop={chat.stop} />
 *
 * Nothing else in the app knows AgentCore. When the backend changes, this file and
 * `agentcoreStream.ts` are what change.
 */
import type { SendQuestion } from '../../src/chat/useConversation.ts'; // in an app: from 'mzj-ui-kit'
import { toAnswerEvents, type StreamEvent } from './agentcoreStream.ts';

/** The part of the template's `AgentCoreClient` that is used here. The real class fits. */
export interface AgentCoreInvoker {
  invoke: (
    query: string,
    sessionId: string,
    accessToken: string,
    onEvent: (event: StreamEvent) => void,
  ) => Promise<void>;
}

/** Who is asking, read when a question is sent: the session of the conversation and a fresh token. */
export interface AgentCoreSession {
  sessionId: string;
  accessToken: string;
}

/**
 * `send` for `useConversation`. The template's client has no way to cancel a request, so Stop only
 * stops showing what arrives: the agent goes on in AgentCore, as the template intends.
 */
export function agentCoreSend(
  client: AgentCoreInvoker,
  getSession: () => AgentCoreSession | Promise<AgentCoreSession>,
): SendQuestion {
  return async (question, emit, signal) => {
    const { sessionId, accessToken } = await getSession();

    await client.invoke(question, sessionId, accessToken, (event) => {
      if (signal.aborted) return;
      toAnswerEvents(event).forEach(emit);
    });
  };
}
