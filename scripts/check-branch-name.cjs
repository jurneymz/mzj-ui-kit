// Fails when a branch is not named the way RELEASING.md says. Run by CI on every pull request:
// `node scripts/check-branch-name.cjs feature/date-paste develop` (the branch, then where it goes).
const VERSION = '\\d+\\.\\d+\\.\\d+';
const NAME = '[a-z0-9][a-z0-9-]*';

/** The release a branch like "release-1.2.0/fix-toast" works on: "release-1.2.0". */
const releaseOf = (branch) => branch.split('/')[0];

/** Each kind of branch: how it is named, and the branch it is merged into. */
const KINDS = [
  { what: 'a feature', name: new RegExp(`^feature/${NAME}$`), into: () => 'develop' },
  { what: 'a release', name: new RegExp(`^release-${VERSION}$`), into: () => 'main' },
  { what: 'work on a release', name: new RegExp(`^release-${VERSION}/${NAME}$`), into: releaseOf },
  { what: 'a hotfix', name: new RegExp(`^hotfix/${NAME}$`), into: () => 'main' },
  // After a release or a hotfix, main goes back into develop so develop has the fix and the version.
  { what: 'main, merged back', name: /^main$/, into: () => 'develop' },
];

const [branch, target] = process.argv.slice(2);
const kind = KINDS.find((candidate) => candidate.name.test(branch));

if (!kind) {
  console.error(`"${branch}" is not a branch name of this repository.`);
  console.error('Use feature/<name>, release-<x.y.z>, release-<x.y.z>/<name> or hotfix/<name>.');
  console.error('Names are lower case with hyphens. See RELEASING.md.');
  process.exit(1);
}
const expected = kind.into(branch);
if (target !== expected) {
  console.error(`"${branch}" is ${kind.what}: it is merged into "${expected}", not "${target}".`);
  console.error('See RELEASING.md.');
  process.exit(1);
}
console.log(`${branch} -> ${target}: ${kind.what}.`);
