import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyAnswerEvent, emptyAnswer, isAnswerEvent } from '../../src/chat/answer.ts';
import {
  toAnswerEvents,
  toToolEndEvent,
  type BedrockStreamEvent,
} from './bedrockConverseStream.ts';

/** One turn as Bedrock sends it: text, a tool, a stop to wait for the tool, then the rest. */
const stream: BedrockStreamEvent[] = [
  { contentBlockDelta: { contentBlockIndex: 0, delta: { text: 'I will check ' } } },
  { contentBlockDelta: { contentBlockIndex: 0, delta: { text: 'the guide.' } } },
  {
    contentBlockStart: {
      contentBlockIndex: 1,
      start: { toolUse: { toolUseId: 'tool-1', name: 'search_guide' } },
    },
  },
  { messageStop: { stopReason: 'tool_use' } },
];
const afterTool: BedrockStreamEvent[] = [
  { contentBlockDelta: { contentBlockIndex: 0, delta: { text: 'The fee is 300 yen.' } } },
  { messageStop: { stopReason: 'end_turn' } },
];

// The test every adapter needs: what it gives passes the check of the library.
test('everything the adapter gives is an AnswerEvent', () => {
  const events = [...stream, ...afterTool, { throttlingException: {} }].flatMap(toAnswerEvents);
  assert.ok(events.length > 0);
  for (const event of events) assert.ok(isAnswerEvent(event), JSON.stringify(event));
  assert.ok(isAnswerEvent(toToolEndEvent('tool-1', '3 pages found.')));
});

test('a turn with a tool becomes text, a finished tool, text', () => {
  const events = [
    ...stream.flatMap(toAnswerEvents),
    toToolEndEvent('tool-1', '3 pages found.'),
    ...afterTool.flatMap(toAnswerEvents),
  ];
  const answer = events.reduce(applyAnswerEvent, emptyAnswer);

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

test('waiting for a tool does not end the answer', () => {
  assert.deepEqual(toAnswerEvents({ messageStop: { stopReason: 'tool_use' } }), []);
});

test('an error from the service breaks the answer off and fails the running tool', () => {
  const events = [...stream, { modelStreamErrorException: {} }].flatMap(toAnswerEvents);
  const answer = events.reduce(applyAnswerEvent, emptyAnswer);

  assert.equal(answer.status, 'failed');
  assert.equal(answer.parts[1].kind === 'tool' && answer.parts[1].status, 'failed');
});

test('a tool that Bedrock ran itself ends when its result block starts', () => {
  assert.deepEqual(
    toAnswerEvents({
      contentBlockStart: { contentBlockIndex: 2, start: { toolResult: { toolUseId: 'tool-1' } } },
    }),
    [{ type: 'toolEnd', id: 'tool-1', failed: false }],
  );
  assert.deepEqual(
    toAnswerEvents({
      contentBlockStart: { start: { toolResult: { toolUseId: 'tool-1', status: 'error' } } },
    }),
    [{ type: 'toolEnd', id: 'tool-1', failed: true }],
  );
});

test('every stop reason of the API reference is handled', () => {
  const ends = [
    'end_turn',
    'stop_sequence',
    'max_tokens',
    'guardrail_intervened',
    'content_filtered',
    'model_context_window_exceeded',
  ];
  for (const stopReason of ends) {
    assert.deepEqual(toAnswerEvents({ messageStop: { stopReason } }), [{ type: 'done' }]);
  }
  for (const stopReason of ['malformed_model_output', 'malformed_tool_use']) {
    assert.deepEqual(toAnswerEvents({ messageStop: { stopReason } }), [{ type: 'error' }]);
  }
});
