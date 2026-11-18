# mzj-ui-kit

React component library built on the [Digital Agency Design System (DADS)](https://design.digital.go.jp/) tokens.
TypeScript, vanilla-extract (styles are compiled at build time), Storybook, Chromatic.

## Use it in an app

```
pnpm add mzj-ui-kit
```

```tsx
import { Button } from 'mzj-ui-kit';
import 'mzj-ui-kit/styles.css'; // once, at the app entry
```

The package ships compiled JavaScript and one CSS file. The app does not need vanilla-extract or the DADS token package.
Works in Next.js App Router: the bundle is marked `'use client'`.

## Commands

This repo uses pnpm (`corepack enable` picks up the pinned version).

| Command | What it does |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm storybook` | Open Storybook at http://localhost:6006 |
| `pnpm build-storybook` | Build the static Storybook into `storybook-static/` |
| `pnpm build` | Build the package into `dist/` (JS, CSS, type declarations) |
| `pnpm lint:package` | Check the package layout with publint |
| `pnpm typecheck` | Type-check the library and the stories |
| `pnpm audit:a11y` | After `build-storybook`: checks every story for reflow at 320px, clipped text, text and target size, focus indicators, forced colours and more (needs `pnpm exec playwright install chromium` once) |
| `pnpm chromatic` | Publish to Chromatic (needs `CHROMATIC_PROJECT_TOKEN`) |

## Releasing

1. `pnpm changeset` after each user-visible change, and commit the generated file.
2. `pnpm version-packages` bumps the version and writes `CHANGELOG.md`.
3. `pnpm release` builds, checks the package and publishes.

Where it publishes is not set yet. For a private registry add `"publishConfig": { "registry": "<url>" }` to `package.json`.
For public npm set `"access": "public"` in `.changeset/config.json`.

## Chromatic

1. Create a project at chromatic.com and copy its project token.
2. Locally: `CHROMATIC_PROJECT_TOKEN=<token> pnpm chromatic`.
3. In GitHub: add the token as the repository secret `CHROMATIC_PROJECT_TOKEN`. `.github/workflows/chromatic.yml` then type-checks, builds, audits and publishes on every push to `main` and on every pull request.

## Rules for new components

- Colours, fonts, radii and shadows come from `src/theme/tokens.css.ts`. Never write a raw colour in a component.
- A project may only replace the key colour, in `src/theme/key-color.ts`.
- Every interactive element spreads `focusRing` from `src/theme/focus.css.ts`.
- Text is 14px or larger. Click targets are 44px or larger where layout allows.
- Public prop types are written by hand, not derived from vanilla-extract types, so the published types stay self-contained (the build fails otherwise).
- A prop that takes an icon is typed `ReactNode`. In its story, use `iconControl` from `src/storybook/` so the Controls panel shows a dropdown of icon names instead of a raw object.
- Each component has a `.tsx`, a `.css.ts` and a `.stories.tsx`. Stories use made-up data only.
- Status is never shown by colour or icon alone: add the words with `VisuallyHidden`.
- No fixed heights around text. Content must survive 320px width, 200% text and forced colours (`pnpm audit:a11y` checks this).
- Accessibility violations fail a story (`a11y: { test: 'error' }` in `.storybook/preview.ts`).

## Layout

```
src/
  theme/            DADS tokens, key colour, focus ring, VisuallyHidden
  button/           Button, IconButton
  dialog/           Dialog, DialogTitle, DialogDescription, DialogClose
  copy-field/       CopyField
  share/            ShareTargetList and neutral glyphs
  avatar-orbit/     AvatarOrbit (decorative)
  table/            DataTable, CellText
  payment-links/    Example: recipients table and share dialog
  deploy-pipeline/  Pipeline parts, usePipelineRun hook, DeployPipeline example
```
