// Fails when an `if` tests more than one condition: `if (a && b)`, `if (a || b)`.
// One condition to an `if`; several reasons are several lines, or the combination gets a name
// first (`const isComplete = a && b;`). See "Code style" in docs/contributing.md. Run by `pnpm lint`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FOLDERS = ['src', 'examples', 'tests', 'scripts'];
const EXTENSIONS = ['.ts', '.tsx', '.cjs'];

const IF = /\bif \(/g;

/** Every source file under the folder. */
function filesIn(folder) {
  const files = [];
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      files.push(...filesIn(full));
      continue;
    }
    if (EXTENSIONS.includes(path.extname(entry.name))) files.push(full);
  }
  return files;
}

/** The text between the bracket at `open` and the bracket that closes it. */
function insideBrackets(source, open) {
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === '(') depth += 1;
    if (source[index] === ')') depth -= 1;
    if (depth === 0) return source.slice(open + 1, index);
  }
  return '';
}

/** Whether the place is on a line that is a comment: `//`, or a line of a block comment. */
function isInComment(source, index) {
  const lineStart = source.lastIndexOf('\n', index) + 1;
  const before = source.slice(lineStart, index).trim();
  return before.startsWith('//') || before.startsWith('*') || before.startsWith('/*');
}

function lineOf(source, index) {
  return source.slice(0, index).split('\n').length;
}

/** The `if`s of a file that test more than one condition, as "file:line  condition". */
function combinedConditions(file) {
  const source = fs.readFileSync(file, 'utf8');
  const found = [];

  for (const match of source.matchAll(IF)) {
    // An `if` written in a comment is not code.
    if (isInComment(source, match.index)) continue;
    const open = match.index + match[0].length - 1;
    const condition = insideBrackets(source, open);
    const isCombined = condition.includes('&&') || condition.includes('||');
    if (!isCombined) continue;

    const where = `${path.relative(ROOT, file)}:${lineOf(source, match.index)}`;
    found.push(`${where}  if (${condition.replace(/\s+/g, ' ')})`);
  }
  return found;
}

const files = FOLDERS.flatMap((folder) => filesIn(path.join(ROOT, folder)));
const found = files.flatMap(combinedConditions);

if (found.length > 0) {
  console.error(`${found.length} if(s) test more than one condition:`);
  for (const line of found) console.error(`  ${line}`);
  console.error(
    'Write one `if` for each condition, or name the combination first and test the name.',
  );
  process.exit(1);
}
console.log(`Every if in ${files.length} files tests one condition.`);
