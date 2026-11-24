/**
 * Fails when a story shows text through <T>...</T> that has no entry in storyDictionary.ts:
 * that text would stay English in the Japanese story. (`t('...')` is checked by TypeScript.)
 * Run by `pnpm lint`.
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const dictionary = fs.readFileSync(path.join(SRC, 'storybook', 'storyDictionary.ts'), 'utf8');

/** `Save: '保存'`, `'Open dialog': '...'` and `"Type \"@\"...": '...'` -> the English keys. */
function dictionaryKeys() {
  const keys = new Set();
  for (const match of dictionary.matchAll(
    /^\s+(?:'((?:[^'\\]|\\.)+)'|"((?:[^"\\]|\\.)+)"|(\w+)):/gm,
  )) {
    const raw = match[1] ?? match[2] ?? match[3];
    keys.add(raw.replace(/\\(.)/g, '$1'));
  }
  return keys;
}

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(file);
    return file.endsWith('.tsx') ? [file] : [];
  });
}

/** JSX text as React reads it: lines trimmed and joined with one space, entities decoded. */
function jsxText(raw) {
  const lines = raw.split('\n').map((line) => line.trim());
  const text = lines.filter(Boolean).join(' ');
  return text
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');
}

const keys = dictionaryKeys();
const missing = [];
for (const file of sourceFiles(SRC)) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/<T>([^<{]+)<\/T>/g)) {
    const text = jsxText(match[1]);
    if (!keys.has(text)) missing.push(`${path.relative(process.cwd(), file)}: "${text}"`);
  }
}

if (missing.length > 0) {
  console.error('Story text with no Japanese entry in src/storybook/storyDictionary.ts:');
  for (const line of missing) console.error(`  ${line}`);
  process.exit(1);
}
