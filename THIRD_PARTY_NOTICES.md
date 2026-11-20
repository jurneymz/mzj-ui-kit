# Third-party notices

This package includes icon artwork from two sources, redistributed here in edited form, and depends on
two font packages that are installed alongside it.

## DADS illustration and icon materials

Source: 「イラストレーション・アイコン素材」（デジタル庁）
https://www.digital.go.jp/policies/servicedesign/designsystem/Illustration_Icons

Terms: `icons-src/dads/LICENSE.txt` (イラストレーション・アイコン素材利用規約).

「イラストレーション・アイコン素材」（デジタル庁）を元に、次の編集・加工を行って提供しています。

- SVG の固定色（#1A1A1C）を取り除き、周囲の文字色を継承するようにしました。
- クリップパスなどの不要なラッパー要素を取り除き、React コンポーネントに変換しました。
- 形状は変更していません。

The original SVG files are kept unchanged in `icons-src/dads/`. The components generated from them
(`src/icons/generated.tsx`) differ only as listed above: the fixed colour is removed so the icon takes the
surrounding text colour, wrapper elements are dropped, and each icon is wrapped as a React component.
The shapes are not altered. This package is not produced or endorsed by the Digital Agency or any
government body.

## Material Symbols

Source: Material Symbols by Google, weight 300, sharp style, taken from the `@material-symbols/svg-300`
npm package (https://github.com/marella/material-symbols).

Licence: Apache License, Version 2.0. A copy is in `icons-src/material-symbols/LICENSE`.

Icons used: apartment, arrow_right_alt, build, campaign, chat_bubble, check, close, cloud, forum, hub, link,
play_arrow, remove, science, visibility.

Changes: the SVG files in `icons-src/material-symbols/` are unmodified. The generated components wrap the
same path data as React components that take the surrounding text colour.

## Noto Sans JP and Noto Sans Mono

`mzj-ui-kit/fonts.css` loads these typefaces from the `@fontsource/noto-sans-jp` and
`@fontsource/noto-sans-mono` npm packages, which are dependencies of this package. The font files are
not copied into this package; they stay in those packages, unmodified.

Licence: SIL Open Font License 1.1. Each package carries its own `LICENSE` file.
Copyright: The Noto Project Authors (https://github.com/notofonts).
