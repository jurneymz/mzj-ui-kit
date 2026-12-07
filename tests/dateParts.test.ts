import assert from 'node:assert/strict';
import { test } from 'node:test';
import { digitsOf, readDate, toIsoDate } from '../src/form/date-input/dateParts.ts';

test('digits: full-width digits are the usual ones, anything else is dropped', () => {
  assert.equal(digitsOf('２０２５'), '2025');
  assert.equal(digitsOf('20a5x'), '205');
  assert.equal(digitsOf(''), '');
});

test('a pasted date fills the three boxes, year first', () => {
  assert.deepEqual(readDate('2025/4/15'), { year: '2025', month: '4', day: '15' });
  assert.deepEqual(readDate('2025-04-05'), { year: '2025', month: '4', day: '5' });
  assert.deepEqual(readDate(' 2024年12月3日 '), { year: '2024', month: '12', day: '3' });
  assert.deepEqual(readDate('２０２５．４．１５'), { year: '2025', month: '4', day: '15' });
  assert.deepEqual(readDate('20250415'), { year: '2025', month: '4', day: '15' });
});

test('text that is not a whole date is left to the box it was pasted into', () => {
  assert.equal(readDate('15'), undefined);
  assert.equal(readDate('4/15'), undefined);
  assert.equal(readDate('hello'), undefined);
  assert.equal(readDate('2025041'), undefined);
});

test('the date that is sent: complete and real, or nothing', () => {
  assert.equal(toIsoDate({ year: '2025', month: '4', day: '15' }), '2025-04-15');
  assert.equal(toIsoDate({ year: '２０２５', month: '４', day: '１５' }), '2025-04-15');
  assert.equal(toIsoDate({ year: '2025', month: '2', day: '30' }), '');
  assert.equal(toIsoDate({ year: '2024', month: '2', day: '29' }), '2024-02-29');
  assert.equal(toIsoDate({ year: '2025', month: '', day: '15' }), '');
  assert.equal(toIsoDate({ year: '2025', month: '13', day: '1' }), '');
});
