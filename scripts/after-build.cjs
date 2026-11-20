// Finishing touches on dist/ after the library build.
const fs = require('fs');
const path = require('path');
const dist = path.join(__dirname, '..', 'dist');

// The font stylesheet is shipped as written: it only points at the @fontsource packages.
fs.copyFileSync(
  path.join(__dirname, '..', 'src', 'theme', 'fonts.css'),
  path.join(dist, 'fonts.css'),
);
fs.writeFileSync(path.join(dist, 'fonts.css.d.ts'), 'export {};\n');

// Lets `import 'mzj-ui-kit/styles.css'` type-check in projects that have no CSS module declarations.
fs.writeFileSync(path.join(dist, 'styles.css.d.ts'), 'export {};\n');

// Published types must not need vanilla-extract: fail the build if a type file reachable from the entry does.
const seen = new Set();
const offenders = [];
const visit = (file) => {
  if (seen.has(file) || !fs.existsSync(file)) return;
  seen.add(file);
  const source = fs.readFileSync(file, 'utf8');
  if (source.includes('@vanilla-extract')) offenders.push(path.relative(dist, file));
  for (const [, spec] of source.matchAll(/from '(\.[^']+)'/g))
    visit(path.join(path.dirname(file), spec + '.d.ts'));
};
visit(path.join(dist, 'index.d.ts'));
visit(path.join(dist, 'icons', 'index.d.ts'));
visit(path.join(dist, 'react-hook-form', 'index.d.ts'));
visit(path.join(dist, 'uppy', 'index.d.ts'));
if (offenders.length) {
  console.error('Published types depend on vanilla-extract:', offenders.join(', '));
  process.exit(1);
}
console.log(`dist ready: ${seen.size} type files checked`);
