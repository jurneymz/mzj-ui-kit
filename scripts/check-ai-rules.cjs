// Fails when something the package exports is not named in AI_RULES.md, so the rules an AI
// assistant reads cannot fall behind the library. Run by `pnpm lint`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const RULES_FILE = path.join(ROOT, 'AI_RULES.md');
const ENTRY_FILE = path.join(ROOT, 'src', 'index.ts');

// The three ways a file of this library exports something.
const EXPORT_LIST = /^export \{([^}]+)\}/gm; //       export { Button, vars as theme } from './x';
const EXPORT_DECLARATION = /^export (?:function|const) (\w+)/gm; // export function isEmail(...)
const EXPORT_ALL = /^export \* from '([^']+)'/gm; //  export * from './form';

// Exported for apps that build on the locale or the theme. An assistant writing a screen has no
// use for them, so the rules do not have to name them.
const NOT_FOR_SCREENS = ['en', 'ja', 'LocaleContext', 'useMessages', 'reducedMotion'];

/** "Button", "vars as theme", "type ButtonProps" → the name the package exports, or '' for a type. */
function nameInList(item) {
  const text = item.trim();
  if (text === '') return '';
  if (text.startsWith('type ')) return '';

  const renamed = text.split(/\s+as\s+/);
  return renamed[renamed.length - 1];
}

/** The names in every `export { ... }` of the source. */
function namesInLists(source) {
  const names = [];
  for (const match of source.matchAll(EXPORT_LIST)) {
    const items = match[1].split(',');
    names.push(...items.map(nameInList));
  }
  return names.filter((name) => name !== '');
}

/** The names of every `export function` and `export const` of the source. */
function namesInDeclarations(source) {
  const names = [];
  for (const match of source.matchAll(EXPORT_DECLARATION)) names.push(match[1]);
  return names;
}

/** './form' as written in `file` → the file it means: form.ts, form.tsx or form/index.ts. */
function resolve(file, target) {
  const base = path.join(path.dirname(file), target);
  const candidates = [`${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')];
  return candidates.find((candidate) => fs.existsSync(candidate));
}

/** The files that `export * from` in the source points to. */
function filesExportedWhole(file, source) {
  const files = [];
  for (const match of source.matchAll(EXPORT_ALL)) {
    const found = resolve(file, match[1]);
    if (found) files.push(found);
  }
  return files;
}

/** Every value (not type) the file exports, itself or through `export * from`. */
function exportedNames(file, visited = new Set()) {
  if (visited.has(file)) return [];
  visited.add(file);

  const source = fs.readFileSync(file, 'utf8');
  const names = [...namesInLists(source), ...namesInDeclarations(source)];

  for (const inner of filesExportedWhole(file, source)) {
    names.push(...exportedNames(inner, visited));
  }
  return names;
}

/** Whether the name stands in the text as a whole word: "Tab" is not found in "Tabs". */
function isNamed(name, text) {
  return new RegExp(`\\b${name}\\b`).test(text);
}

const rules = fs.readFileSync(RULES_FILE, 'utf8');
const names = [...new Set(exportedNames(ENTRY_FILE))];
const required = names.filter((name) => !NOT_FOR_SCREENS.includes(name));
const missing = required.filter((name) => !isNamed(name, rules));

if (missing.length > 0) {
  console.error(`AI_RULES.md does not name ${missing.length} export(s) of the package:`);
  for (const name of missing) console.error(`  - ${name}`);
  console.error('Add each to a table in AI_RULES.md, under what it is needed for.');
  process.exit(1);
}
console.log(`AI_RULES.md names all ${names.length} exports.`);
