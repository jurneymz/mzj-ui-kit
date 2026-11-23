import type { Meta, StoryObj } from '@storybook/react-vite';
import { vars } from './tokens.css';
import { typography } from './typography';
import * as s from './Typography.stories.css';

const sample = 'デザインシステム Design System 0123456789';
const paragraph =
  'デジタル庁デザインシステムは、誰もが使いやすいウェブサイトをつくるための指針です。' +
  'Readable text has enough size, enough space between lines, and enough contrast.';

// Purpose-named styles, with where each one is used.
const textStyles: [keyof typeof typography.text, string][] = [
  ['body', 'Running text, input values, table cells'],
  ['bodyLarge', 'Large checkbox and radio labels'],
  ['caption', 'Hints, timestamps, file sizes, "Required"'],
  ['label', 'Button text, field labels, legends'],
  ['labelLarge', 'Large field label, title of a compact card'],
  ['labelSmall', 'Table headers, status badges, step names'],
  ['title', 'Dialog and section titles'],
  ['headingMedium', 'Page heading (not used by components)'],
  ['headingLarge', 'Page heading (not used by components)'],
];

/** "16px / 400 / 1.5" for a text style, read back from the values in typography.ts. */
function spec(name: keyof typeof typography.text): string {
  const style = typography.text[name];
  const px = Object.entries(typography.size).find(([, value]) => value === style.size);
  const size = px ? `${px[0]}px` : style.size;
  return `${size} / ${style.weight} / ${style.lineHeight}`;
}

const sizes = Object.keys(typography.size).map(Number) as (keyof typeof typography.size)[];
// Steps that a text style used by a component points at.
const usedByComponents = [14, 16, 18, 20];

/**
 * The typography of the theme, as the components use it.
 * To change any of it, edit `src/theme/typography.ts`: that file is the only place these values live.
 */
function Typography() {
  return (
    <div className={s.page}>
      <section className={s.section} aria-labelledby="type-styles">
        <h2 id="type-styles" className={s.heading}>
          Text styles
        </h2>
        <p className={s.note}>
          What components use. Each is a size, a weight and a line height chosen for one purpose.
          Change a line in <code className={s.token}>typography.text</code> and every place with
          that purpose follows.
        </p>
        <ul className={s.list}>
          {textStyles.map(([name, use]) => (
            <li key={name} className={s.row}>
              <span>
                <code className={s.token}>vars.text.{name}</code>
                <span className={s.noteBlock}>{spec(name)}</span>
                <span className={s.noteBlock}>{use}</span>
              </span>
              <span
                style={{
                  fontSize: vars.text[name].size,
                  fontWeight: vars.text[name].weight,
                  lineHeight: vars.text[name].lineHeight,
                }}
              >
                {sample}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="type-family">
        <h2 id="type-family" className={s.heading}>
          Typefaces
        </h2>
        <p className={s.note}>
          Loaded by <code className={s.token}>mzj-ui-kit/fonts.css</code>. Noto Sans JP has no
          hangul: Korean text falls back to the device font unless you add a Korean family.
        </p>
        <ul className={s.list}>
          <li className={s.row}>
            <code className={s.token}>vars.font.sans</code>
            <span>
              <span className={s.familySample}>{sample}</span>
              <span className={s.note}>{typography.family.sans}. All text.</span>
            </span>
          </li>
          <li className={s.row}>
            <code className={s.token}>vars.font.mono</code>
            <span>
              <span className={s.monoSample}>main · a3f7c1d 0123456789</span>
              <span className={s.note}>
                {typography.family.mono}. Code, ids, and numbers that should line up.
              </span>
            </span>
          </li>
        </ul>
      </section>

      <section className={s.section} aria-labelledby="type-size">
        <h2 id="type-size" className={s.heading}>
          Size steps
        </h2>
        <p className={s.note}>
          The scale the text styles are built from. Named by their size in px. Stored in rem, so
          they grow with the reader&apos;s browser setting. Nothing is smaller than 14; body text is
          16.
        </p>
        <ul className={s.list}>
          {sizes.map((size) => (
            <li key={size} className={s.row}>
              <span>
                <code className={s.token}>vars.fontSize[{size}]</code>
                <span className={s.noteBlock}>
                  {typography.size[size]}
                  {usedByComponents.includes(size) && ' · used by a component text style'}
                </span>
              </span>
              <span
                style={{
                  fontSize: vars.fontSize[size],
                  lineHeight: vars.lineHeight.tight,
                  overflowWrap: 'anywhere',
                }}
              >
                {sample}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="type-weight">
        <h2 id="type-weight" className={s.heading}>
          Weights
        </h2>
        <ul className={s.list}>
          <li className={s.row}>
            <code className={s.token}>vars.fontWeight.normal</code>
            <span className={s.weightNormal}>
              {sample} ({typography.weight.normal}) Text.
            </span>
          </li>
          <li className={s.row}>
            <code className={s.token}>vars.fontWeight.bold</code>
            <span className={s.weightBold}>
              {sample} ({typography.weight.bold}) Labels, headings, emphasis.
            </span>
          </li>
        </ul>
      </section>

      <section className={s.section} aria-labelledby="type-leading">
        <h2 id="type-leading" className={s.heading}>
          Line heights
        </h2>
        <ul className={s.list}>
          {(['tight', 'base', 'loose'] as const).map((name) => (
            <li key={name} className={s.row}>
              <span>
                <code className={s.token}>vars.lineHeight.{name}</code>
                <span className={s.noteBlock}>{typography.lineHeight[name]}</span>
              </span>
              <p
                style={{
                  margin: 0,
                  fontSize: vars.fontSize[16],
                  lineHeight: vars.lineHeight[name],
                }}
              >
                {paragraph}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const meta = {
  title: 'Theme/Typography',
  component: Typography,
} satisfies Meta<typeof Typography>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
