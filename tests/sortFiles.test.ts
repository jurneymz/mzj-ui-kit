import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sortFiles } from '../src/file-upload/sortFiles.ts';

const words = {
  type: (name: string) => `type ${name}`,
  size: (name: string) => `size ${name}`,
  count: (max: number) => `count ${max}`,
  duplicate: (name: string) => `duplicate ${name}`,
};
const file = (name: string, size = 10, type = 'application/pdf') =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1 });

test('files that keep the rules are taken, waiting to be sent', () => {
  const { accepted, rejected } = sortFiles([file('a.pdf'), file('b.pdf')], [], {}, words);
  assert.deepEqual(
    accepted.map((item) => [item.name, item.status]),
    [
      ['a.pdf', 'queued'],
      ['b.pdf', 'queued'],
    ],
  );
  assert.deepEqual(rejected, []);
});

test('a file of another type, one too large and one picked twice are refused, each with its reason', () => {
  const rules = { accept: '.pdf,image/*', maxSize: 100 };
  const picked = [
    file('notes.txt', 10, 'text/plain'),
    file('big.pdf', 500),
    file('a.pdf'),
    file('a.pdf'),
    file('photo.png', 10, 'image/png'),
  ];
  const { accepted, rejected } = sortFiles(picked, [], rules, words);
  assert.deepEqual(
    accepted.map((item) => item.name),
    ['a.pdf', 'photo.png'],
  );
  assert.deepEqual(
    rejected.map((refusal) => [refusal.reason, refusal.message]),
    [
      ['type', 'type notes.txt'],
      ['size', 'size big.pdf'],
      ['duplicate', 'duplicate a.pdf'],
    ],
  );
});

test('files that are one too many get a single message, and count what is in the list already', () => {
  const there = sortFiles([file('a.pdf')], [], {}, words).accepted;
  const picked = [file('b.pdf'), file('c.pdf'), file('d.pdf')];
  const { accepted, rejected } = sortFiles(picked, there, { maxFiles: 2 }, words);
  assert.deepEqual(
    accepted.map((item) => item.name),
    ['b.pdf'],
  );
  assert.deepEqual(rejected, [{ name: '', reason: 'count', message: 'count 2' }]);
});
