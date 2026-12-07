import assert from 'node:assert/strict';
import { test } from 'node:test';
import { diffText } from '../src/rag/diffText.ts';

const runs = (before: string, after: string) =>
  diffText(before, after, 'en').map((piece) => `${piece.kind}:${piece.text}`);

test('the same text is one run', () => {
  assert.deepEqual(runs('The fee is 300 yen.', 'The fee is 300 yen.'), [
    'same:The fee is 300 yen.',
  ]);
});

test('a word taken out is one removed run between what stays', () => {
  assert.deepEqual(runs('The fee is about 300 yen.', 'The fee is 300 yen.'), [
    'same:The fee is ',
    'removed:about ',
    'same:300 yen.',
  ]);
});

test('a word replaced is removed, then added', () => {
  assert.deepEqual(runs('until Friday', 'by Friday'), [
    'removed:until',
    'added:by',
    'same: Friday',
  ]);
});

test('text added at the end, and text removed from the end', () => {
  assert.deepEqual(runs('Friday', 'Friday, 14 March'), ['same:Friday', 'added:, 14 March']);
  assert.deepEqual(runs('Friday, 14 March', 'Friday'), ['same:Friday', 'removed:, 14 March']);
});
