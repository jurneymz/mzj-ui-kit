---
'mzj-ui-kit': patch
---

Fixes:

- A busy `Button` no longer submits its form, and `aria-disabled` now switches off `Button`, `IconButton` and `Switch`. `aria-disabled="false"` no longer locks a checkbox, radio or input.
- Esc in a calendar or on a tooltip no longer closes the dialog around it. A drag that starts inside a dialog and ends outside no longer closes it.
- Keys pressed while Japanese, Korean or Chinese text is being composed are left to the input method in `Composer`, `Combobox` and `EmailInput`.
- An `AccordionItem` with `open` shows what the app says. `Tabs` show the first tab when the chosen one is gone.
- The menu drawer of `AppShell` closes when the window gets wide. Links to a place in the page stop under the header, and nothing takes the focus behind an `ActionBar`.
- The title of a `SidePanel` stays in view while the panel scrolls.
- The focus is no longer dropped after "Clear selection" in a `SelectionBar` or after a `Suggestion` is applied, dismissed or undone.
