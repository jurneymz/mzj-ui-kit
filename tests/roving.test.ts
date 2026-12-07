import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rovingIndex, wrapAround } from '../src/hooks/roving.ts';

test('past the last comes the first, before the first the last', () => {
  assert.equal(wrapAround(3, 2), 0);
  assert.equal(wrapAround(-1, 2), 2);
  assert.equal(wrapAround(1, 2), 1);
});

test('arrows move by one and go round the ends, Home and End go to the ends', () => {
  assert.equal(rovingIndex('ArrowRight', 0, 2, 'row'), 1);
  assert.equal(rovingIndex('ArrowRight', 2, 2, 'row'), 0);
  assert.equal(rovingIndex('ArrowLeft', 0, 2, 'row'), 2);
  assert.equal(rovingIndex('Home', 2, 2, 'row'), 0);
  assert.equal(rovingIndex('End', 0, 2, 'row'), 2);
});

test('a column moves with Up and Down, and other keys do not move it', () => {
  assert.equal(rovingIndex('ArrowDown', 0, 2, 'column'), 1);
  assert.equal(rovingIndex('ArrowUp', 0, 2, 'column'), 2);
  assert.equal(rovingIndex('ArrowRight', 0, 2, 'column'), -1);
  assert.equal(rovingIndex('a', 0, 2, 'row'), -1);
});

test('with nothing focused yet, Down goes to the first and Up to the last', () => {
  assert.equal(rovingIndex('ArrowDown', -1, 2, 'column'), 0);
  assert.equal(rovingIndex('ArrowUp', -1, 2, 'column'), 2);
});
