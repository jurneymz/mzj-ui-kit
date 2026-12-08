// Fails when a file reaches another folder with a path that climbs: `from '../theme/cx'`.
// Across folders the source imports through the alias `@/`, which is the `src` folder:
// `from '@/theme/cx'`. A file reads the same wherever it is, and moving it changes no import.
// A file in the same folder is still `./Button.css`.
// It also fails when a file of the package imports from src/storybook or src/samples: those are
// for the stories and are not published.
// Run by `pnpm lint`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FOLDERS = ['src', '.storybook'];
const SOURCE_FILE = /\.tsx?$/;
/**
 * Storybook builds its own frame (the manager) without Vite, so the alias is not known there:
 * these files reach `src` with a path.
 */
const WITHOUT_ALIAS = ['.storybook/manager.tsx', '.storybook/KeyColorPicker.tsx'];
/** An import, an export or a dynamic import whose path starts by going up a folder. */
const CLIMBING_IMPORT = /(?:from|import|import\()\s*'(\.\.\/[^']*|\.\.)'/;

/** Every source file under the folder. */
function sourceFilesIn(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) return sourceFilesIn(file);
    if (SOURCE_FILE.test(entry.name)) return [file];
    return [];
  });
}

/** The lines of a file that climb, as "file:line  text". */
function climbingLinesOf(file) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const name = path.relative(ROOT, file);
  return lines
    .map((line, index) => ({ line, number: index + 1 }))
    .filter(({ line }) => CLIMBING_IMPORT.test(line))
    .map(({ line, number }) => `  ${name}:${number}  ${line.trim()}`);
}

/** What only the stories use: it is not in the package, so nothing in the package may need it. */
const STORIES_ONLY = /from '@\/(storybook|samples)\//;
const isStoryFile = (name) => /\.stories\.|^src\/(storybook|samples)\/|^\.storybook\//.test(name);

/** The lines of a library file that import something of the stories. */
function storyImportsOf(file) {
  const name = path.relative(ROOT, file);
  if (isStoryFile(name)) return [];
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  return lines
    .map((line, index) => ({ line, number: index + 1 }))
    .filter(({ line }) => STORIES_ONLY.test(line))
    .map(({ line, number }) => `  ${name}:${number}  ${line.trim()}`);
}

const usesAlias = (file) => !WITHOUT_ALIAS.includes(path.relative(ROOT, file));
const files = FOLDERS.flatMap((folder) => sourceFilesIn(path.join(ROOT, folder))).filter(usesAlias);
const found = files.flatMap(climbingLinesOf);

if (found.length > 0) {
  console.error("Imports that climb out of their folder. Write them with the alias: '@/theme/cx'.");
  console.error(found.join('\n'));
  process.exit(1);
}
const leaked = files.flatMap(storyImportsOf);
if (leaked.length > 0) {
  console.error('A file of the package imports something that only the stories have.');
  console.error('Move the file to src/samples/, or do without the import.');
  console.error(leaked.join('\n'));
  process.exit(1);
}
console.log(`imports: ${files.length} files reach other folders through '@/'`);
