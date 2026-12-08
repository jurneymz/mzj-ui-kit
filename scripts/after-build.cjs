// Finishing touches on dist/ after the library build:
//   - ships the font stylesheet and the type files that let the two stylesheets be imported;
//   - writes the `@/` alias of the source as relative paths in the type files;
//   - fails the build if a published type file needs vanilla-extract.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

/** The entry points of the package. Every type file they reach is checked. */
const ENTRIES = ['index.d.ts', 'icons/index.d.ts', 'react-hook-form/index.d.ts', 'uppy/index.d.ts'];
/** `from './something'` in a type file: the files it reaches. */
const RELATIVE_IMPORT = /from '(\.[^']+)'/g;
/** A type file with nothing in it: enough for `import 'mzj-ui-kit/styles.css'` to type-check. */
const EMPTY_TYPES = 'export {};\n';

function shipStylesheets() {
  // The font stylesheet is shipped as written: it only points at the @fontsource packages.
  fs.copyFileSync(path.join(ROOT, 'src', 'theme', 'fonts.css'), path.join(DIST, 'fonts.css'));
  fs.writeFileSync(path.join(DIST, 'fonts.css.d.ts'), EMPTY_TYPES);
  // For projects that have no CSS module declarations.
  fs.writeFileSync(path.join(DIST, 'styles.css.d.ts'), EMPTY_TYPES);
}

/** `'@/theme/cx'` in a type file: the alias for `src`, which only this repository knows. */
const ALIAS_IMPORT = /'@\/([^']+)'/g;

/** Every type file in dist, in every folder. */
function allTypeFiles(folder = DIST) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) return allTypeFiles(file);
    if (entry.name.endsWith('.d.ts')) return [file];
    return [];
  });
}

/** The path from one type file to another file of dist, as an import writes it: "../theme/cx". */
function pathFrom(file, target) {
  const relative = path
    .relative(path.dirname(file), path.join(DIST, target))
    .split(path.sep)
    .join('/');
  if (relative.startsWith('.')) return relative;
  return `./${relative}`;
}

/**
 * The source imports through the alias `@/` (= src). An app that installs the package has no
 * such alias, so in the published type files every one of them becomes a relative path.
 */
function writeAliasesAsPaths() {
  for (const file of allTypeFiles()) {
    const source = fs.readFileSync(file, 'utf8');
    const written = source.replace(ALIAS_IMPORT, (_, target) => `'${pathFrom(file, target)}'`);
    if (written !== source) fs.writeFileSync(file, written);
  }
}

/** Every type file reachable from the entries, each one once. */
function reachableTypeFiles() {
  const seen = new Set();
  const visit = (file) => {
    if (seen.has(file)) return;
    if (!fs.existsSync(file)) return;
    seen.add(file);

    const source = fs.readFileSync(file, 'utf8');
    for (const [, target] of source.matchAll(RELATIVE_IMPORT)) {
      visit(path.join(path.dirname(file), `${target}.d.ts`));
    }
  };
  for (const entry of ENTRIES) visit(path.join(DIST, entry));
  return [...seen];
}

function needsVanillaExtract(file) {
  return fs.readFileSync(file, 'utf8').includes('@vanilla-extract');
}

shipStylesheets();
writeAliasesAsPaths();

const typeFiles = reachableTypeFiles();
const offenders = typeFiles.filter(needsVanillaExtract).map((file) => path.relative(DIST, file));

if (offenders.length > 0) {
  console.error('Published types depend on vanilla-extract:', offenders.join(', '));
  process.exit(1);
}
console.log(`dist ready: ${typeFiles.length} type files checked`);
