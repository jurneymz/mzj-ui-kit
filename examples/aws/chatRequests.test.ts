import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  isBedrockUserMessage,
  isRatingRequest,
  toBedrockMessage,
  toRatingRequest,
  type MessageDecision,
  type RatingDecision,
} from './chatRequests.ts';

const messages: MessageDecision[] = [
  { kind: 'ask', text: 'How do I apply?' },
  { kind: 'approve', toolUseId: 'tool-1' },
  { kind: 'reject', toolUseId: 'tool-1' },
];
const ratings: RatingDecision[] = [
  { kind: 'rate', answerId: 'a-1', rating: 'helpful' },
  { kind: 'rate', answerId: 'a-1', rating: 'notHelpful', reason: 'The fee is wrong.' },
  { kind: 'rate', answerId: 'a-1', rating: 'notHelpful', reason: '' },
];

// The test every adapter needs: what it gives passes the check of the contract.
test('every message decision becomes a valid Bedrock user message', () => {
  for (const decision of messages) {
    const message = toBedrockMessage(decision);
    assert.ok(isBedrockUserMessage(message), JSON.stringify(message));
  }
});

test('every rating becomes a valid rating request', () => {
  for (const decision of ratings) {
    const request = toRatingRequest(decision);
    assert.ok(isRatingRequest(request), JSON.stringify(request));
  }
});

test('a question is sent as text', () => {
  assert.deepEqual(toBedrockMessage(messages[0]), {
    role: 'user',
    content: [{ text: 'How do I apply?' }],
  });
});

test('an approval and a refusal answer the tool call that asked', () => {
  const approved = toBedrockMessage(messages[1]);
  const rejected = toBedrockMessage(messages[2]);

  assert.deepEqual(approved.content[0], {
    toolResult: {
      toolUseId: 'tool-1',
      content: [{ text: 'The person approved. Go ahead.' }],
      status: 'success',
    },
  });
  assert.notDeepEqual(approved, rejected);
});

test('an empty reason is sent as no comment', () => {
  assert.equal(toRatingRequest(ratings[2]).comment, null);
  assert.equal(toRatingRequest(ratings[1]).comment, 'The fee is wrong.');
});
