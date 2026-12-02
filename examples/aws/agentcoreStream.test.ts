import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyAnswerEvent, emptyAnswer, isAnswerEvent } from '../../src/chat/answer.ts';
import { toAnswerEvents, type StreamEvent } from './agentcoreStream.ts';

/** One turn as the Strands parser of the template emits it: a tool, then the answer. */
const stream: StreamEvent[] = [
  { type: 'meta', agentDeployedAt: '2026-11-30T09:00:00Z' },
  { type: 'lifecycle', event: 'init' },
  { type: 'text', content: 'I will check ' },
  { type: 'text', content: 'the guide.' },
  { type: 'tool_use_start', toolUseId: 'tool-1', name: 'search_guide' },
  { type: 'tool_use_delta', toolUseId: 'tool-1', input: '{"query":"fee"}' },
  { type: 'message', role: 'assistant', content: [] },
  { type: 'tool_result', toolUseId: 'tool-1', result: '3 pages found.' },
  { type: 'message', role: 'user', content: [] },
  { type: 'text', content: 'The fee is 300 yen.' },
  { type: 'result', stopReason: 'end_turn' },
];

// The test every adapter needs: what it gives passes the check of the library.
test('everything the adapter gives is an AnswerEvent', () => {
  const failure: StreamEvent = { type: 'error', code: 500, message: 'failed', retryable: true };
  const events = [...stream, failure].flatMap(toAnswerEvents);
  assert.ok(events.length > 0);
  for (const event of events) assert.ok(isAnswerEvent(event), JSON.stringify(event));
});

test('a turn with a tool becomes text, a finished tool, text', () => {
  const answer = stream.flatMap(toAnswerEvents).reduce(applyAnswerEvent, emptyAnswer);

  assert.deepEqual(answer, {
    status: 'done',
    parts: [
      { kind: 'text', text: 'I will check the guide.' },
      {
        kind: 'tool',
        id: 'tool-1',
        name: 'search_guide',
        status: 'done',
        detail: '3 pages found.',
      },
      { kind: 'text', text: 'The fee is 300 yen.' },
    ],
  });
});

test('what the screen does not show gives no event', () => {
  const quiet = stream.filter((event) =>
    ['meta', 'lifecycle', 'tool_use_delta', 'message'].includes(event.type),
  );
  assert.equal(quiet.length, 5);
  assert.deepEqual(quiet.flatMap(toAnswerEvents), []);
});

test('an error breaks the answer off and fails the running tool', () => {
  const broken: StreamEvent[] = [
    ...stream.slice(0, 5),
    { type: 'error', code: 401, message: 'UNAUTHORIZED' },
  ];
  const answer = broken.flatMap(toAnswerEvents).reduce(applyAnswerEvent, emptyAnswer);

  assert.equal(answer.status, 'failed');
  assert.equal(answer.parts[1].kind === 'tool' && answer.parts[1].status, 'failed');
});
