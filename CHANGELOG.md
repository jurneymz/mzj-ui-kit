# mzj-ui-kit

## 0.4.0

### Minor Changes

- eb65678: Spacing that used to be left to the app. `DialogHeader`, `DialogContent` and `DialogActions` give a dialog its padding and the room between its title, fields and buttons. `Stack` puts parts one under the other with room between them (`gap` 8, 16, 24 or 32). `AppShell` takes away the margin a browser gives a page, so its band reaches the edges of the window.

## 0.3.0

### Minor Changes

- b1762b3: The example screens are no longer exported: `DeployPipeline` and its parts (`PipelineCard`, `Panel`, `Stepper`, `usePipelineRun` and the rest), `RecipientsTable`, `SharePaymentLinkDialog` and `AvatarOrbit`. They were screens of one product, not parts of a kit. They stay in the repository under `src/samples/` and in Storybook under Examples, to copy from. The stylesheet is smaller for it.

### Patch Changes

- 1b21a3e: In Safari a card changed while it is shown (laid down and stood up again) kept a height a few pixels too low and cut its tags. The package now ships its `LICENSE` file.
- b1762b3: With React 18, rendering on a server no longer warns about `useLayoutEffect` (cards with tags, the accordion, the composer). The package is now tried with React 18 as well as 19: types, a build, a run in the browser and a render on a server.

## 0.2.2

### Patch Changes

- 67209e8: A shorter README: what the kit is, a working chat in one example, and links to the guides, which moved to `docs/`.

## 0.2.1

### Patch Changes

- 48d35bf: Published to npm: `pnpm add mzj-ui-kit`. The README now starts with what is different about the kit, first of all that a conversation is bound to any backend with one function.

## 0.2.0

### Minor Changes

- ef0fb5e: Parts for reviewing a document: `Finding`, `FindingList`, `FindingSummary` and `FindingMark` for what a review found, `ActionBar` for a bar that stays at the bottom of the window, and `ProgressCount` for "Handled 2 / 6".
- ef0fb5e: New, and changed by default:
  
  - Toasts show at the top of the screen. `<ToastProvider placement="bottom">` puts them back at the bottom.
  - A card sizes and cuts its text with CSS: the title shows two lines and the description three, and the text size follows the width of the card. Cards of one row are the same height; rows can differ.
  - The focus indicator follows the key colour. `FocusColorScope` and `createFocusColor` set it by hand.
  - `Dialog` and `ConfirmDialog` take `focusAfterClose`, for a dialog that deletes what it was opened from. Enter in a text box of a `ConfirmDialog` presses its main button.
  - A whole date pasted into a `DateInput` fills its three boxes, and full-width digits are taken as digits.
  - `MessageList` scrolls a new message into view, wherever the person had scrolled to.
  - A toast waits while it is pointed at or holds the focus.

### Patch Changes

- ef0fb5e: Fixes:
  
  - A busy `Button` no longer submits its form, and `aria-disabled` now switches off `Button`, `IconButton` and `Switch`. `aria-disabled="false"` no longer locks a checkbox, radio or input.
  - Esc in a calendar or on a tooltip no longer closes the dialog around it. A drag that starts inside a dialog and ends outside no longer closes it.
  - Keys pressed while Japanese, Korean or Chinese text is being composed are left to the input method in `Composer`, `Combobox` and `EmailInput`.
  - An `AccordionItem` with `open` shows what the app says. `Tabs` show the first tab when the chosen one is gone.
  - The menu drawer of `AppShell` closes when the window gets wide. Links to a place in the page stop under the header, and nothing takes the focus behind an `ActionBar`.
  - The title of a `SidePanel` stays in view while the panel scrolls.
  - The focus is no longer dropped after "Clear selection" in a `SelectionBar` or after a `Suggestion` is applied, dismissed or undone.
