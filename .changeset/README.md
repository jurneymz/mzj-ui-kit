# Changesets

Run `pnpm changeset` with each change, and commit the file it creates: patch, minor or major, and
one sentence for the people who use the package. `pnpm changeset --empty` for a change they
cannot notice.

`pnpm version-packages`, on a release branch, turns the collected files into a version and a
`CHANGELOG.md` entry. The whole cycle is in [RELEASING.md](../RELEASING.md).
