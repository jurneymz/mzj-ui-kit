import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectedShare, toggleAll, toggleKey } from '../src/table/selection.ts';

test('a key is added, and taken away when it was there', () => {
  assert.deepEqual(toggleKey(['a'], 'b'), ['a', 'b']);
  assert.deepEqual(toggleKey(['a', 'b'], 'a'), ['b']);
});

test('none, some or all of the rows that show are selected', () => {
  assert.equal(selectedShare(['a', 'b'], []), 'none');
  assert.equal(selectedShare(['a', 'b'], ['a']), 'some');
  assert.equal(selectedShare(['a', 'b'], ['a', 'b', 'z']), 'all');
  assert.equal(selectedShare([], ['z']), 'none');
});

test('the box in the header selects every row that shows, and keeps the other pages', () => {
  assert.deepEqual(toggleAll(['a', 'b'], ['a', 'z']), ['z', 'a', 'b']);
  assert.deepEqual(toggleAll(['a', 'b'], ['a', 'b', 'z']), ['z']);
});
