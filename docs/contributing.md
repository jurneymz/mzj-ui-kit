# Working on the kit

## Code style

Readable comes first. If a shorter or cleverer version is harder to follow, the longer one wins.
Written so the next person can follow a value from where it is decided to where it is used.

- Ternaries: Never nested. A ternary is for one plain either/or. Anything more is `if` with
  early returns, a `switch`, or a small named function (`statusOf`, `stateText`, `messageOf`).
- `if`: One condition each. Several reasons to stop are several lines, each with its reason
  beside it. When conditions belong together, name the combination first
  (`const isComplete = ...`) and test the name. `pnpm lint` enforces this.
- Defaults: Resolved once, near the top, into a named variable. No chains like
  `a ?? b?.c ?? d`.
- Context that may be missing: Has a complete default value (`noField`, `noGroup`), so readers
  of it never write `?.`.
- `?.()`: Kept for one thing, calling an optional callback prop: `onChange?.(event)`.
- Shared behaviour: Lives in `hooks/`. `useMergedRefs` (a component's own ref plus the
  caller's), `useControllableState` (a value the parent may or may not own), `useLatest`.
- Imports: A file in another folder is imported through the alias `@/`, which is `src`:
  `import { cx } from '@/theme/cx'`. A file in the same folder is `./Button.css`. `pnpm lint`
  enforces this. The build writes the alias back as relative paths in the published type files.
- Files: One component per file, named after it (`FieldLabel.tsx`). Context and hooks sit in
  their own files next to it. `pnpm lint` enforces this.
- `:hover`: Write it as usual. The build wraps every hover rule in `@media (hover: hover)`, so
  it never sticks after a tap on a phone.
- `:active`: Give it to anything pressable too. That is what touch users see.
- Touch targets: One under 44px grows on touch screens with the `touch` query from
  `theme/focus.css.ts`.
- Repeated styles: Come from `theme/common.css.ts`: `...text.caption`, `...listReset`,
  `...row(gap)`, `...stack(gap)`, `...centered`.
- Style names: The outermost element of a component is always `root`. The other parts are named
  after what they are (`title`, `list`, `close`), not after how they look.
- Sizes: Those that repeat are tokens: `vars.size.target` (44px), `vars.size.control.sm/md/lg`,
  `vars.size.icon.sm/md/lg/xl`. A size used in one place stays a number in that place.
- Story text: Goes through `<T>` or `useStoryText()`, and must have a Japanese entry in
  `storybook/storyDictionary.ts`. `pnpm lint` and `pnpm typecheck` fail when one is missing.
- `style={{ ... }}`: Not for looks, in components or in stories. Styles go in a `.css.ts` file.
  Inline style is only for a value worked out at run time, such as a progress amount.
- Props: Always a named interface right above the component:
  `export interface AvatarProps { ... }`, then `function Avatar({ name }: AvatarProps)`. Never a
  type written inside the signature. To add to the props of another component, `extends`.
- `interface` or `type`: `interface` for props and any other object shape. `type` only for what
  an interface cannot say: a union, a function type, an alias.
- Choosing between two elements: Not with a ternary inside JSX, least of all inside a `.map()`.
  Move the choice into a small component that returns early. `{condition && <X />}` is fine.
- Event handlers: Named functions above the `return` (`handleClick`, `handleDrop`), not logic
  written inside the JSX.
- Lint: `pnpm lint` runs the React team's own rules (Rules of Hooks, effect dependencies, the
  React Compiler checks) and the JSX accessibility rules. A rule is switched off on a single
  line only, with the reason written above it.
  return;`), each with its reason beside it. When conditions do belong together, the combination
gets a name first (`const isComplete = ...`) and the `if`reads the name.`pnpm lint` enforces
  this.
- A default is resolved once, near the top, into a named variable. No chains like `a ?? b?.c ?? d`.
- A context that may be missing has a complete default value (`noField`, `noGroup`), so readers of it
  never write `?.`. The "am I inside a Field?" question is answered in one place.
- `?.()` is kept for one thing: calling an optional callback prop (`onChange?.(event)`).
- Shared plumbing lives in `theme/`: `useMergedRefs` (a component's own ref plus the caller's),
  `useControllableState` (a value the parent may or may not own), `joinIds`.
- A file in another folder is imported through the alias `@/`, which is `src`:
  `import { cx } from '@/theme/cx'`, never `'../../theme/cx'`. A file in the same folder is
  `./Button.css`. `pnpm lint` enforces this. (The alias is set in `tsconfig.json` and
  `vite.shared.ts`; the build writes it back as relative paths in the published type files.)
- One component per file, named after it (`FieldLabel.tsx`, `EmailSuggestion.tsx`). Context and hooks sit in
  their own files next to it (`FieldContext.ts`, `useFieldControl.ts`). `pnpm lint` enforces this.
- Write `:hover` as usual. The build wraps every hover rule in `@media (hover: hover)`, so it never sticks
  after a tap on a phone. Give anything pressable an `:active` style too: that is what touch users see.
  A target under 44px grows on touch screens with the `touch` query from `theme/focus.css.ts`.
- Repeated style fragments come from `theme/common.css.ts`: `...text.caption` (size, weight and line
  height of a text style), `...listReset`, `...row(gap)`, `...stack(gap)`, `...centered`, and the selector
  pieces `disabled` / `enabled` for "cannot be used right now". Set a single property by hand
  only when the element must inherit the rest, and say so in a comment.
- Style names: the outermost element of a component is always `root` (`s.root`). The other parts are
  named after what they are (`title`, `list`, `close`), not after how they look.
- Sizes that repeat are tokens: `vars.size.target` (44px, the smallest thing a finger can press),
  `vars.size.control.sm/md/lg` (heights of inputs and buttons) and `vars.size.icon.sm/md/lg/xl`.
  A width or height used in one place stays a number in that place.
- Story text goes through `<T>` or `useStoryText()` and must have a Japanese entry in
  `storybook/storyDictionary.ts`. `pnpm lint` and `pnpm typecheck` fail when one is missing.
- No `style={{ ... }}` for looks, in components or in stories. Styles go in a `.css.ts` file
  (stories share `storybook/story.css.ts`). Inline style is only for a value computed at run time or one
  that is the data itself, such as a progress amount or the colour of a swatch.
- Props are always a named interface right above the component: `export interface AvatarProps { ... }`
  then `function Avatar({ name }: AvatarProps)`. Never an inline type in the signature
  (`({ name }: { name: string })`), not even for one prop. To add to another component's props, extend:
  `interface ExampleProps extends DateInputProps { wrong?: boolean }`.
- `interface` for props and any other object shape; `type` only for what an interface cannot say: a
  union (`type Tone = 'info' | 'error'`), a function type, an alias. `extends` reports a property that
  clashes with the one it inherits, where `&` would let it through.
- No ternary that picks between two elements inside JSX (`{a ? <X /> : <Y />}`), least of all inside a
  `.map()`. Move the choice into a small component of its own that returns early:
  `if (part.kind === 'tool') return <ToolCall ... />; return <p>...</p>;`. `{condition && <X />}` is fine.
- Event handlers are named functions above the `return` (`handleClick`, `handleDrop`), not logic written
  inside the JSX. An inline arrow is only for handing an argument to one: `onClick={() => choose(email)}`.
- `pnpm lint` runs the React team's own rules (Rules of Hooks, effect dependencies, the React Compiler
  checks such as "no refs during render" and "no setState straight inside an effect") and the JSX
  accessibility rules. A rule is only switched off on a single line, with the reason written above it.

## Commands

This repo uses pnpm (`corepack enable` picks up the pinned version).

| Command                | What it does                                                                                                                                                                                                                                                                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install`         | Install dependencies. Once per computer, also `pnpm exec playwright install chromium` for the tests                                                                                                                                                                                                            |
| `pnpm storybook`       | Open Storybook at http://localhost:6006                                                                                                                                                                                                                                                                        |
| `pnpm build-storybook` | Build the static Storybook into `storybook-static/`                                                                                                                                                                                                                                                            |
| `pnpm icons`           | Regenerate `src/icons/generated.tsx` from the SVG files in `icons-src/`                                                                                                                                                                                                                                        |
| `pnpm docs:images`     | After `build-storybook`: takes the pictures of the README again from the stories, into `docs/images/`                                                                                                                                                                                                          |
| `pnpm build`           | Build the package into `dist/` (JS, CSS, type declarations)                                                                                                                                                                                                                                                    |
| `pnpm lint:package`    | Check the package layout with publint                                                                                                                                                                                                                                                                          |
| `pnpm typecheck`       | Type-check the library and the stories                                                                                                                                                                                                                                                                         |
| `pnpm test`            | Everything a change must pass: the unit tests, then builds Storybook and runs the accessibility audit and the behaviour tests                                                                                                                                                                                  |
| `pnpm test:unit`       | Tests of the pure functions (colours, text differences, file rules) and of the example adapters in `examples/`. No browser                                                                                                                                                                                     |
| `pnpm test:behaviour`  | Uses the components in a real browser: forms, email suggestions, uploads (with a stand-in S3), Uppy, Japanese, touch, dialog. `node scripts/behaviour.cjs "dialog"` runs one. `BROWSER=firefox` or `BROWSER=webkit` (Safari) runs them in another browser, after `pnpm exec playwright install firefox webkit` |
| `pnpm check`           | The quick checks before a commit: `typecheck`, `lint`, `format:check` and `test:unit`. No browser, a few seconds                                                                                                                                                                                               |
| `pnpm lint`            | `lint:code` (React rules: hooks, compiler checks, JSX accessibility; no warnings allowed) and `lint:rules` (the house rules: one condition per `if`, motion from the theme, every export named in `AI_RULES.md`, every story text translated, `@/` for imports across folders)                                 |
| `pnpm format`          | Format every file with Prettier (`pnpm format:check` only reports)                                                                                                                                                                                                                                             |
| `pnpm audit:a11y`      | After `build-storybook`: checks every story for reflow at 320px, clipped text, text and target size, focus indicators, forced colours and more (needs `pnpm exec playwright install chromium` once)                                                                                                            |
| `pnpm chromatic`       | Publish to Chromatic (needs `CHROMATIC_PROJECT_TOKEN`)                                                                                                                                                                                                                                                         |

`pnpm audit:a11y` opens every story at six settings in both languages: a few minutes, and it says
how far it has got as it goes. It looks at three settings at the same time;
`AUDIT_AT_ONCE=6 pnpm audit:a11y` is faster on a machine with memory to spare.

The scripts behind these are in `scripts/`: the behaviour tests in `scripts/behaviour/` (one file
for each part of the library: forms, dates, files, chat, data, screens), the checks of the audit in
`scripts/audit/inspectPage.cjs`, and what both share in `scripts/lib/`. They follow the same code
rules as the library; `pnpm lint` checks them too.

## Releasing

Git flow, with the checks and the release run by CI: `feature/<name>` into `develop`, a
`release-<x.y.z>` branch into `main`, a tag and a GitHub Release from there. The whole cycle,
step by step, is in [RELEASING.md](../RELEASING.md).

1. `pnpm changeset` with each change: patch, minor or major, and a sentence for the changelog.
2. `pnpm version-packages` on the release branch bumps the version and writes `CHANGELOG.md`.
3. Merging the release branch into `main` releases it.

## Chromatic

1. Create a project at chromatic.com and copy its project token.
2. Locally: `CHROMATIC_PROJECT_TOKEN=<token> pnpm chromatic`.
3. In GitHub: add the token as the repository secret `CHROMATIC_PROJECT_TOKEN`. `.github/workflows/ci.yml` then publishes on every pull request and on every push to `main`, `develop` and release branches.

## Rules for new components

- Colours, fonts, radii: From `src/theme/tokens.css.ts`. Never a raw colour in a component.
- Motion: A transition or an animation that plays once takes its length from `vars.motion`
  (`change`, `enter`, `leave`). 0.1 second everywhere.
- Text: Uses a style named after its purpose (`vars.text.body`, `vars.text.label`), not a size
  step. 14px or larger.
- Focus: Every interactive element spreads `focusRing` from `src/theme/focus.css.ts`.
- Targets: 44px or larger where the layout allows.
- Prop types: Written by hand, not derived from vanilla-extract types, so the published types
  stay self-contained. The build fails otherwise.
- Icon props: Typed `ReactNode`. In the story, use `iconArg` from `src/storybook/` so the
  Controls panel shows a list of icon names.
- Files: Each component has a `.tsx`, a `.css.ts` and a `.stories.tsx`. Stories use made-up
  data only, and what they show beyond the component goes in `src/samples/`.
- State: Never shown by colour or icon alone. Add the words with `VisuallyHidden`.
- Heights: None fixed around text. Content must survive 320px width, 200% text and forced
  colours. `pnpm audit:a11y` checks this.
- Accessibility: A violation fails a story (`a11y: { test: 'error' }` in
  `.storybook/preview.tsx`).

## Layout

```
docs/               The guides the README links to
src/
  theme/            DADS tokens, key and focus colours, motion (movements and the hooks that play them), VisuallyHidden
  storybook/        What Storybook itself needs, and every story uses: T, story.css.ts,
                    storyLocale.ts, storyDictionary.ts, iconControl.tsx. Not in the package.
    guides/         Stories that explain a rule, not a part (keys, state, wording)
  samples/          Made-up screens and data that the stories show. Not in the package.
    chat/ data/ feedback/ forms/ guides/ review/ theme/
    deploy-pipeline/ payment-links/ avatar-orbit/   Whole example screens
  hooks/            Behaviour shared by the parts, with no look of its own: useLatest, useControllableState,
                    useMergedRefs, useCopy, useModalDialog, usePressOutside, and the arrow-key maths (roving.ts)
  button/           Button, IconButton
  dialog/           Dialog, DialogTitle, DialogDescription, DialogClose
  copy-field/       CopyField
  form/             One folder per part:
    field/          Field, FieldLabel, FieldDescription, FieldError, RequiredMark, FormField, useFieldControl
    input/  textarea/  select/  email-input/
    checkbox/  radio/  fieldset/
    control.css.ts  choice.css.ts   (looks shared by the text controls / by checkbox and radio)
  file-upload/      FileUpload and its parts, useFileUpload, createS3Uploader, file-name helpers
  uppy/             Optional adapter: useUppyUpload drives FileUpload from an Uppy instance
  react-hook-form/  Optional adapter: Form, RhfField, RhfRadioGroup, RhfCheckbox, RhfFieldset, RhfFileUpload
  locale/           Built-in text in English and Japanese, LocaleProvider
  icons/            Icon components generated from icons-src/ (DADS + Material Symbols)
  share/            ShareTargetList
  table/            DataTable, CellText
```
