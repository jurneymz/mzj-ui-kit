import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyAnswerEvent, emptyAnswer, type AnswerEvent } from '../../src/chat/answer.ts';
import { agentCoreSend, type AgentCoreInvoker } from './agentcoreBinding.ts';
import type { StreamEvent } from './agentcoreStream.ts';

const session = () => ({ sessionId: 'session-1', accessToken: 'token-1' });

/** Stands in for the template's client: remembers what it was asked and plays some events. */
function fakeClient(events: StreamEvent[]) {
  const calls: string[][] = [];
  const client: AgentCoreInvoker = {
    invoke: (query, sessionId, accessToken, onEvent) => {
      calls.push([query, sessionId, accessToken]);
      events.forEach(onEvent);
      return Promise.resolve();
    },
  };
  return { client, calls };
}

test('the question, the session and the token reach the client, and the answer comes back', async () => {
  const { client, calls } = fakeClient([
    { type: 'text', content: 'The fee is 300 yen.' },
    { type: 'result', stopReason: 'end_turn' },
  ]);
  const emitted: AnswerEvent[] = [];

  const send = agentCoreSend(client, session);
  await send('What is the fee?', (event) => emitted.push(event), new AbortController().signal);

  assert.deepEqual(calls, [['What is the fee?', 'session-1', 'token-1']]);
  assert.deepEqual(emitted.reduce(applyAnswerEvent, emptyAnswer), {
    status: 'done',
    parts: [{ kind: 'text', text: 'The fee is 300 yen.' }],
  });
});

test('after Stop nothing more is shown', async () => {
  const { client } = fakeClient([{ type: 'text', content: 'late' }]);
  const emitted: AnswerEvent[] = [];
  const stopped = new AbortController();
  stopped.abort();

  await agentCoreSend(client, session)('Question', (event) => emitted.push(event), stopped.signal);

  assert.deepEqual(emitted, []);
});

test('a request that fails is passed on, so the conversation shows the answer as broken off', async () => {
  const client: AgentCoreInvoker = { invoke: () => Promise.reject(new Error('UNAUTHORIZED')) };
  const send = agentCoreSend(client, session);

  await assert.rejects(send('Question', () => undefined, new AbortController().signal));
});
