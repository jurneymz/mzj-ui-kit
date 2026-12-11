# How a change gets released

The cycle of this repository: where a change starts, what checks it, and how it becomes a
version people can install. It is Git flow with continuous integration and delivery, as in
"모던 소프트웨어 개발, 배포 라이프사이클" (Jay Lee, devserum), with its rule for work on a release
branch.

## The branches

| Branch                   | What it holds                                        | Made from         | Merged into       |
| ------------------------ | ---------------------------------------------------- | ----------------- | ----------------- |
| `main`                   | What is released. Every version is a tag on it       |                   |                   |
| `develop`                | What the next version will be                        |                   |                   |
| `feature/<name>`         | One change                                           | `develop`         | `develop`         |
| `release-<x.y.z>`        | A version being made ready: only fixes, no new parts | `develop`         | `main`            |
| `release-<x.y.z>/<name>` | One fix for that version, when several people fix it | `release-<x.y.z>` | `release-<x.y.z>` |
| `hotfix/<name>`          | A fix for what is released, that cannot wait         | `main`            | `main`            |

After a release or a hotfix, `main` is merged back into `develop`, so `develop` has the fix and
the new version number.

```
feature/date-paste ──┐
feature/finding ─────┼─▶ develop ──▶ release-1.2.0 ──────────────▶ main ── tag v1.2.0
                     │                  ▲       │                   │
                     │   release-1.2.0/fix-toast┘                   │
                     └──────────────────────────────────────────────┘  main back into develop
                                                    hotfix/esc ──▶ main ── tag v1.2.1
```

Names are lower case with hyphens. Nothing is pushed to `main`, `develop` or a release branch
directly: every change arrives by pull request, with a review. Protect the three in the settings
of the repository.

## What runs by itself

| When                                               | What runs                                                                                                                                       |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| A pull request into `develop`, a release or `main` | The branch name and where it goes; `pnpm check`, the build and the package; every story in a browser (accessibility, then behaviour); Chromatic |
| ...into `develop` or a release branch              | Also: the change comes with a changeset                                                                                                         |
| A merge into `develop`                             | The same checks again, on what `develop` now is                                                                                                 |
| A push to a release branch                         | The same checks, and the package as it would be released, kept with the run ("release-candidate") to try in an app                              |
| A merge into `main` with a new version             | The release: the tag `v<x.y.z>` and a GitHub Release with the changelog of the version and the package (`.tgz`)                                 |

`.github/workflows/ci.yml` is the first four rows, `.github/workflows/release.yml` the last.
A merge into `main` that does not change the version (documentation, CI) releases nothing.

## Versions

Semantic Versioning, read for a library of parts:

| Version | When                                                                                                                                         |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Major   | An app that uses the package has to change: a part or a prop removed or renamed, a default that changes what people see or what a press does |
| Minor   | Something new that no app has to adopt: a part, a prop, a variant                                                                            |
| Patch   | A fix: the part now does what it already said it does                                                                                        |

The version is not chosen at release time. Each change says which of the three it is when it is
made (`pnpm changeset`), and the release takes the largest.

## A change (most days)

```bash
git switch develop && git pull
git switch -c feature/date-paste
# ...the change, with its test...
pnpm check                 # types, lint, house rules, formatting, unit tests
pnpm changeset             # patch, minor or major, and one sentence for the changelog
git add -A && git commit -m "feat: paste a whole date into the date input"
git push -u origin feature/date-paste     # then a pull request into develop
```

The sentence of the changeset is for someone who uses the package: what they can now do, or
what no longer goes wrong. A change they cannot notice (CI, a test, this file) still needs a
changeset to pass the check: `pnpm changeset --empty`.

## A release

1. Branch from `develop`, named after the version the changesets add up to
   (`pnpm changeset status` says which):
   ```bash
   git switch develop && git pull
   git switch -c release-1.2.0
   pnpm version-packages    # writes the version into package.json and the changes into CHANGELOG.md
   git add -A && git commit -m "chore: version 1.2.0"
   git push -u origin release-1.2.0
   ```
2. Try it. CI keeps the package of the branch as "release-candidate": install that `.tgz` in an
   app, or run `pnpm test` here.
3. Fix what is found on the release branch, not on `develop`. One fix by one person: commit
   to a branch `release-1.2.0/<name>` and open a pull request into `release-1.2.0`. Each fix
   has a changeset; when the fixes are in, run `pnpm version-packages` on the release branch
   again so the changelog has them. New parts do not go in: they wait on `develop`.
4. Pull request from `release-1.2.0` into `main`. When it is merged, the release runs by
   itself: tag `v1.2.0`, GitHub Release, package attached.
5. Pull request from `main` into `develop`, so `develop` has the fixes and the version.
6. Delete the release branch.

## A hotfix

For something wrong in what is released that cannot wait for the next release.

```bash
git switch main && git pull
git switch -c hotfix/esc-closes-dialog
# ...the fix, with a test that fails without it...
pnpm changeset             # patch
pnpm version-packages      # 1.2.0 -> 1.2.1, and the changelog
git add -A && git commit -m "fix: Esc in a calendar no longer closes the dialog around it"
git push -u origin hotfix/esc-closes-dialog   # then a pull request into main
```

Merged into `main`, it is released as `v1.2.1` by itself. Then `main` into `develop`, as after a
release.

## Where a release goes

Each release is published to npm and, with the same package attached, as a GitHub Release:

```bash
pnpm add mzj-ui-kit
```

The npm account asks for a second factor to publish, and a workflow has nobody to give one. So
the release workflow stages the version (`npm stage publish`, with the secret `NPM_TOKEN`): it is
on npm but not out. A person lets it out:

1. Open the package on npmjs.com, then **Staged Packages**.
2. **Approve** the version. npm asks for the second factor here.

`npm view mzj-ui-kit version` shows the new version a moment later. The tag and the GitHub
Release are made by the same run, without waiting for the approval. A version that is already on
npm, or staged, is not sent again, so a run that failed half-way can be started again.

## Before the pull request into main

- [ ] `pnpm test` passes here (unit tests, both audits, behaviour tests).
- [ ] `CHANGELOG.md` says what changed in words an app developer understands.
- [ ] A major version says, for each breaking change, what to change in an app.
- [ ] The release candidate was installed in one real app, and its screens were looked at.
- [ ] `AI_RULES.md` names every new part (`pnpm lint` checks this).
