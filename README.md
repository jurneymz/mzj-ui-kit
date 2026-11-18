# mzj-ui-kit

React component library built on the [Digital Agency Design System (DADS)](https://design.digital.go.jp/) tokens.
TypeScript, vanilla-extract (styles are compiled at build time), Storybook, Chromatic.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run storybook` | Open Storybook at http://localhost:6006 |
| `npm run build-storybook` | Build the static Storybook into `storybook-static/` |
| `npm run typecheck` | Type-check the library and the stories |
| `npm run audit` | After `build-storybook`: checks every story for reflow at 320px, clipped text, text and target size, focus indicators, forced colours and more (needs `npx playwright install chromium` once) |
| `npm run chromatic` | Publish to Chromatic (needs `CHROMATIC_PROJECT_TOKEN`) |

## Chromatic

1. Create a project at chromatic.com and copy its project token.
2. Locally: `CHROMATIC_PROJECT_TOKEN=<token> npm run chromatic`.
3. In GitHub: add the token as the repository secret `CHROMATIC_PROJECT_TOKEN`. `.github/workflows/chromatic.yml` then runs on every push to `main` and on every pull request.

## Rules for new components

- Colours, fonts, radii and shadows come from `src/theme/tokens.css.ts`. Never write a raw colour in a component.
- A project may only replace the key colour, in `src/theme/key-color.ts`.
- Every interactive element spreads `focusRing` from `src/theme/focus.css.ts`.
- Text is 14px or larger. Click targets are 44px or larger where layout allows.
- Each component has a `.tsx`, a `.css.ts` and a `.stories.tsx`. Stories use made-up data only.
- Status is never shown by colour or icon alone: add the words with `VisuallyHidden`.
- No fixed heights around text. Content must survive 320px width, 200% text and forced colours (`npm run audit` checks this).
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
