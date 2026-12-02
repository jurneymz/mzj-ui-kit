import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  applyAnswerEvent,
  emptyAnswer,
  isAnswerEvent,
  type AnswerEvent,
} from '../src/chat/answer.ts';

test('usage adds up over the answer and stays when the answer ends', () => {
  const events: AnswerEvent[] = [
    { type: 'usage', inputTokens: 1200, outputTokens: 300 },
    { type: 'text', text: 'The fee is 300 yen.' },
    { type: 'usage', inputTokens: 800, outputTokens: 150 },
    { type: 'done' },
  ];
  for (const event of events) assert.ok(isAnswerEvent(event));

  const answer = events.reduce(applyAnswerEvent, emptyAnswer);
  assert.deepEqual(answer.usage, { inputTokens: 2000, outputTokens: 450 });
  assert.equal(answer.status, 'done');
});

test('an answer without a usage event has no usage', () => {
  const answer = applyAnswerEvent(emptyAnswer, { type: 'done' });
  assert.equal(answer.usage, undefined);
});

test('a usage event without numbers is not an AnswerEvent', () => {
  assert.equal(isAnswerEvent({ type: 'usage', inputTokens: '12' }), false);
});
