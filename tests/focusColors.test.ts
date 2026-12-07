import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createFocusColor } from '../src/theme/createFocusColor.ts';
import { focusColorVariables, focusColors } from '../src/theme/focusColors.ts';

test('only the colours that are given become variables', () => {
  assert.deepEqual(focusColorVariables({ outline: '#0f766e' }), {
    '--mzj-focus-outline': '#0f766e',
  });
  assert.deepEqual(focusColorVariables({}), {});
});

test('the DADS indicator is black with yellow', () => {
  assert.deepEqual(focusColorVariables(focusColors.dads), {
    '--mzj-focus-outline': '#000000',
    '--mzj-focus-ring': '#ffd43d',
    '--mzj-focus-fill': '#ffd43d',
  });
});

test('one colour gives the three: a line of its hue, white for the ring, a pale tint for the ground', () => {
  assert.deepEqual(createFocusColor('#0f766e'), {
    outline: '#07736b',
    ring: '#ffffff',
    fill: '#e0f8f4',
  });
});

test('a colour too pale to show on white is made much darker for the line', () => {
  assert.equal(createFocusColor('#7dd3fc').outline, '#016f94');
});

test('something that is not a colour is refused', () => {
  assert.throws(() => createFocusColor('teal'));
});
