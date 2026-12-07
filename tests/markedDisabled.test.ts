import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isMarkedDisabled } from '../src/hooks/markedDisabled.ts';

test('aria-disabled: only true and "true" switch a control off', () => {
  assert.equal(isMarkedDisabled(true), true);
  assert.equal(isMarkedDisabled('true'), true);
  assert.equal(isMarkedDisabled(false), false);
  assert.equal(isMarkedDisabled('false'), false);
  assert.equal(isMarkedDisabled(undefined), false);
});
