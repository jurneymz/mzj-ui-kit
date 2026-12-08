// Prints what CHANGELOG.md says about one version: the text under its "## 1.2.0" heading.
// The release workflow puts it in the GitHub Release. `node scripts/release-notes.cjs 1.2.0`;
// without a version it takes the one in package.json.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CHANGELOG = path.join(ROOT, 'CHANGELOG.md');
/** A version heading, as Changesets writes it: "## 1.2.0". */
const VERSION_HEADING = /^## /;

function versionAsked() {
  const asked = process.argv[2];
  if (asked) return asked;
  return require(path.join(ROOT, 'package.json')).version;
}

/** The lines between the heading of `version` and the next version heading. */
function notesOf(version, lines) {
  const start = lines.indexOf(`## ${version}`);
  if (start < 0) return [];
  const after = lines.slice(start + 1);
  const next = after.findIndex((line) => VERSION_HEADING.test(line));
  if (next < 0) return after;
  return after.slice(0, next);
}

function main() {
  const version = versionAsked();
  if (!fs.existsSync(CHANGELOG)) {
    console.error(
      'CHANGELOG.md does not exist yet. Run `pnpm version-packages` on the release branch.',
    );
    process.exit(1);
  }
  const notes = notesOf(version, fs.readFileSync(CHANGELOG, 'utf8').split('\n'));
  const text = notes.join('\n').trim();
  if (text === '') {
    console.error(`CHANGELOG.md has nothing under "## ${version}".`);
    process.exit(1);
  }
  console.log(text);
}

main();
