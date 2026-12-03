// Fails when a style sets its own length for a change: `transition: 'color 200ms'`.
// Every transition and every animation that plays once takes its length from the theme
// (`vars.motion.change`, `.enter`, `.leave`), so the whole library changes at one speed and a
// project sets it in one place (`--mzj-motion-duration`). An animation that keeps going
// (`infinite`: a spinner, a skeleton) has a period of its own and is left alone.
// It also fails when a style draws a movement of its own with `keyframes`: the ways of appearing
// and going away are all in src/theme/motion.css.ts.
// Run by `pnpm lint`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const STYLES = '.css.ts';

/** A line that sets a transition or an animation, with its value. */
const MOTION_LINE = /^\s*(transition|animation): (.+)$/;
/** A length of time written out: `200ms`, `0.2s`, `1.6s`. */
const WRITTEN_LENGTH = /\b\d+(\.\d+)?m?s\b/;

/** Every style file under the folder. */
function styleFilesIn(folder) {
  const files = [];
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      files.push(...styleFilesIn(full));
      continue;
    }
    if (entry.name.endsWith(STYLES)) files.push(full);
  }
  return files;
}

/** Whether the value of a transition or an animation sets a length of its own for a change. */
function setsOwnLength(value) {
  if (value.includes('infinite')) return false;
  return WRITTEN_LENGTH.test(value);
}

/** The lines of a file that set their own length, as "file:line  text". */
function ownLengths(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const found = [];

  lines.forEach((line, index) => {
    const match = line.match(MOTION_LINE);
    if (!match) return;
    if (!setsOwnLength(match[2])) return;
    found.push(`${path.relative(ROOT, file)}:${index + 1}  ${line.trim()}`);
  });
  return found;
}

/** The one file where movements are drawn. */
const MOTION_FILE = path.join('src', 'theme', 'motion.css.ts');
const KEYFRAMES = /\bkeyframes\(/g;
const KEEPS_GOING = /\binfinite\b/g;

/**
 * A file that draws a movement of its own. Only what keeps going (a spinner) may: so a file may
 * call `keyframes` as many times as it has `infinite` animations, and no more.
 */
function drawsOwnMovement(file) {
  if (file.endsWith(MOTION_FILE)) return false;
  const source = fs.readFileSync(file, 'utf8');
  const drawn = (source.match(KEYFRAMES) || []).length;
  const keepGoing = (source.match(KEEPS_GOING) || []).length;
  return drawn > keepGoing;
}

const styleFiles = styleFilesIn(path.join(ROOT, 'src'));
const found = styleFiles.flatMap(ownLengths);
const ownMovements = styleFiles.filter(drawsOwnMovement);

if (ownMovements.length > 0) {
  console.error(
    'These styles draw a movement of their own. Take one from src/theme/motion.css.ts:\n',
  );
  console.error(ownMovements.map((file) => `  ${path.relative(ROOT, file)}`).join('\n'));
  process.exit(1);
}

if (found.length > 0) {
  console.error('These styles set their own length for a change. Use vars.motion instead:\n');
  console.error(found.map((line) => `  ${line}`).join('\n'));
  process.exit(1);
}
console.log('motion: every change takes its length and its movement from the theme');
