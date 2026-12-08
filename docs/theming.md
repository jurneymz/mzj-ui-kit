# Colour, language, fonts and motion

## Key colour

Blue, the DADS key colour, is built in. To use another colour, wrap the app (or one section) in
`KeyColorScope`. Text, borders and errors stay. The focus indicator follows the key colour: a
line in the key colour, a white ring inside it, and the palest key colour behind focused text.

To choose the focus colours yourself, wrap the app (or a part of a page) in `FocusColorScope`:

```tsx
import { FocusColorScope, focusColors } from 'mzj-ui-kit';

// One colour: the line, the ring and the ground behind focused text are made from it.
<FocusColorScope color="#0f766e">
  <App />
</FocusColorScope>

// The three written out. What is left out keeps following the key colour:
<FocusColorScope color={{ outline: '#0f766e', fill: '#ccfbf1' }}>...</FocusColorScope>

// The DADS indicator, black with yellow:
<FocusColorScope color={focusColors.dads}>...</FocusColorScope>
```

- `color="#0f766e"`: From one colour. The line is your colour, made as dark as it takes to stand
  out from white. The ring is white, and the ground is a pale tint of the same hue.
  `createFocusColor` gives the same three values.
- `outline`: The line round what has the focus.
- `ring`: The thin ring between the line and the thing, usually the colour of the page.
- `fill`: The ground behind a focused link or line of text.
- Colours written out by hand: Used as given. The line must stand out from what is around it by
  3:1 or more, and nothing checks that for you.
- Without a wrapper: The same colours are three CSS variables, `--mzj-focus-outline`,
  `--mzj-focus-ring` and `--mzj-focus-fill`. Set them on `:root` in your own CSS, or get them
  from `focusColorVariables(color)`.

```tsx
import { KeyColorScope, keyColors, createKeyColor } from 'mzj-ui-kit';

<KeyColorScope color={keyColors.green}>
  <App />
</KeyColorScope>

// your own brand colour: give the fill, the other seven are made from it
<KeyColorScope color={createKeyColor('#0f766e')}>

// or start from a preset and change some of the eight colours
<KeyColorScope color={{ ...keyColors.ink, fill: '#222222', text: '#222222' }}>
```

- Presets: `blue`, `lightBlue`, `green`, `purple`, `magenta`, `orange`, `ink`. Storybook shows
  them side by side under Theme / Key colours, and the Key colour switch in the toolbar tries
  one on any story.
- `createKeyColor(fill)`: Makes the whole set from one colour. Hover and active are one and two
  steps darker, and the pale backgrounds have the same hue. A colour too light for white text is
  darkened just enough to reach 4.5:1.
- Colours written out by hand: Must keep 4.5:1 contrast. White on `fill`, and `text` on white,
  `subtle` and `subtleActive`.
- CSS variables: The theme is plain variables with stable names (`--mzj-color-key`,
  `--mzj-text-body-size`, ...). Any of them can be overridden in your own stylesheet.

## Language

The text the components write themselves ("Required", "Choose files", "Uploading 40%", error reasons)
comes in English and Japanese. English is the default.

```tsx
import { LocaleProvider } from 'mzj-ui-kit';

<LocaleProvider locale="ja">
  <App />
</LocaleProvider>;
```

- Your own text: Yours to translate. The provider covers only what the library supplies.
- Props: Still win. `<RequiredMark>必ず入力</RequiredMark>`, `labels` on `FileList`, and so on.
- Another language: Pass a complete `Messages` object instead of `"ja"`. `en` and `ja` are
  exported as a start.
- `lang` on `<html>`: Set it too, so screen readers pronounce the page correctly.
- Storybook: The Language switch in the toolbar changes the components and the sample text.
  `pnpm audit:a11y` checks both languages.
- Japanese wording: The rules (noun-form buttons, 「を」 on buttons and 「の」 in titles, how to
  write an error) are in Storybook under Guides / Wording (Japanese).
- Not translated: The reasons `createS3Uploader` gives for a failed upload.

## Fonts

```tsx
import 'mzj-ui-kit/styles.css';
import 'mzj-ui-kit/fonts.css'; // Noto Sans JP 400/700 and Noto Sans Mono 400, self-hosted
```

The theme asks for the DADS typefaces. `fonts.css` provides them from the `@fontsource` packages that
install with this library: no request to Google Fonts, and the browser fetches only the character
ranges a page uses. Without it the components fall back to the device's `sans-serif`.

Typography is set by purpose in `src/theme/typography.ts`:

```ts
const text = {
  body: style(16, 'normal', 'base'), // running text, input values, table cells
  caption: style(14, 'normal', 'base'), // hints, timestamps, "Required"
  label: style(16, 'bold', 'base'), // button text, field labels, legends
  labelSmall: style(14, 'bold', 'base'), // table headers, status badges
  title: style(20, 'bold', 'tight'), // dialog and section titles
  // bodyLarge, labelLarge, headingMedium, headingLarge
};
```

Components use these (`vars.text.label.size`), never a raw size, so one edit changes every place with
that purpose. The same file holds the typefaces and the size steps (14 to 64) the styles are built from.
Storybook shows all of it under Theme / Typography.

- `next/font` or your own files: Skip `fonts.css` and load a family named `Noto Sans JP`
  yourself.
- Korean text: Noto Sans JP has no hangul, so it falls back to the device font. For a Korean
  screen add `@fontsource/noto-sans-kr`, and put `'Noto Sans KR'` after `'Noto Sans JP'` in the
  font stack of your page.
- Cost: The font packages add about 85 MB to `node_modules`, because every weight is in there.
  What reaches the browser is far smaller: a few pieces of 30 to 100 KB per page.

## How fast things change

Everything that changes takes 0.1 second: a button under the pointer, a card, a menu or a dialog
that appears, the side panel sliding in and out. There is one length, in the theme:

```css
:root {
  --mzj-motion-duration: 100ms; /* the default; set another and every change follows */
}
```

- `vars.motion.change`: Something that stays changes colour, size or place.
- `vars.motion.enter`: Something appears.
- `vars.motion.leave`: Something goes away.
- A length of your own: Never. `pnpm lint` fails on `transition: 'color 200ms'`.
- Movements: All in one file, `src/theme/motion.css.ts`. Change one there and every part that
  uses it follows. No keyframes anywhere else.

  | Appearing   | Used by                               |
  | ----------- | ------------------------------------- |
  | `fade`      | a tab panel, a row added to a list    |
  | `rise`      | a message, a toast, a tooltip         |
  | `drop`      | a menu, a calendar, a list of choices |
  | `settle`    | a new line of a log                   |
  | `grow`      | a dialog                              |
  | `pop`       | the tick of something done            |
  | `fromRight` | the side panel                        |
  | `fromEdge`  | the drawer                            |

  Going away: `fade`, `toRight`, and `shrink` for words leaving a sentence.

- In an app: `import { enter } from 'mzj-ui-kit'`, then `<Card className={enter.rise} />`.
- In a style of the library: `style([enter.rise, { ... }])`, or inside a selector
  `'&[open]': entering.grow`.
- Leaving: What was closed fades out before it leaves the page: a toast, a menu, a tooltip, the
  side panel. `usePresence` keeps a part in the page until its way out has ended.
- When a page opens: Nothing plays its entrance. What is there is simply there, and a refresh
  does not make the screen flicker in.
- What moves in: Only what happens while the person is looking. An item added to a list that
  was already on the page (`EntranceScope`, `useArrivedLater`), or a part that changed after it
  was put on the page (`useChangedSinceMount`).
- What keeps turning: The spinner, the skeleton and the running marks of the deploy pipeline
  have a period of their own and are not part of this.
- Reduced motion: When the person asks for it, nothing moves.

## Proportions of a screen

The parts of a screen are sized from one another, each step the one before times the golden ratio
(1.618), rounded to the DADS 8px grid. `proportion` holds the values; `AppShell`, `NavList`
and `ChatLayout` already use them.

|                    | Size           | From                | Used by                                                                    |
| ------------------ | -------------- | ------------------- | -------------------------------------------------------------------------- |
| Inset of the frame | 24px           |                     | header band, rows and top of the sidebar, side panel                       |
| Inset of the page  | 40px           | 24 x 1.618          | around the content of `AppShell`, on all four sides                        |
| Sidebar            | 288px (18em)   | the DADS drawer     | sidebar, drawer, tooltip of `Term`, `ActionMenu`                           |
| Narrow column      | 472px (29.5em) | 760 / 1.618         | `Dialog`, toast, a chat bubble, a short form, the side panel at its widest |
| Reading column     | 760px (47.5em) | 288 x 1.618 x 1.618 | `ChatLayout`, an article                                                   |
| Wide page          | 1232px (77em)  | 760 x 1.618         | a table, a dashboard                                                       |

- Content and `SidePanel`: Share the row 61.8% to 38.2%.
- Sizes inside a component: A 48px button, a 44px row and 8px corners are the DADS values and
  are not part of this. The proportions are for how the parts of a screen sit next to one
  another.
- The header and the sidebar: The product name and the rows of the sidebar start on the same
  line, 24px in.
- `ChatLayout`: The page of a conversation: `title`, the messages as children, `composer`. One
  centred column of the reading width, as tall as the window. Only the messages scroll.

## Icons

```tsx
import { AddIcon, CompleteFillIcon } from 'mzj-ui-kit/icons';

<AddIcon />                       // 24px, decorative, takes the text colour
<AddIcon size={16} />             // 16, 24, 32 or 40
<AddIcon label="Add item" />      // meaningful on its own: read out by screen readers
```

135 icons: every DADS icon in line and fill, plus 15 Material Symbols (weight 300, sharp) for what DADS
does not cover. Browse them in Storybook under Theme / Icons. Rules, from the DADS icon guideline:

- Line or fill: Use line icons. Use fill only to mark an active state, together with bold text.
- Colour: It carries meaning. Do not colour icons for decoration.
- Sizes: 16, 24, 32 or 40, always square.
- A missing icon: Add it from Material Symbols, weight 300, sharp. Put the SVG in
  `icons-src/material-symbols/`, list it in `THIRD_PARTY_NOTICES.md`, and run `pnpm icons`.
- Icon props: Typed `ReactNode`, so any icon fits, or a brand logo you are allowed to use.

Sources and licence terms are in `THIRD_PARTY_NOTICES.md`.
