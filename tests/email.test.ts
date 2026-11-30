import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isEmail } from '../src/form/email.ts';

test('ordinary addresses pass', () => {
  for (const address of [
    'hana@example.com',
    'Hana.Kim+test@Example.com',
    'first_last-1@my-site.co.kr',
    'a@mail.example.co.jp',
    'hana@example.cloud',
    'hana@example.technology',
    '  hana@example.com  ',
  ]) {
    assert.ok(isEmail(address), address);
  }
});

test('slips of the hand are caught', () => {
  for (const address of [
    '',
    'hana.example.com',
    'hana@examplecom',
    'hana@example.c',
    'hana@@example.com',
    'hana@example..com',
    'hana kim@example.com',
    '!!hana@example.com!!',
    'hana@example.com, sora@example.com',
  ]) {
    assert.equal(isEmail(address), false, address);
  }
});
