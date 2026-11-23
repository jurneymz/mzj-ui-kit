import type { Meta, StoryObj } from '@storybook/react-vite';
import { vars } from './tokens.css';
import { typography } from './typography';

const sample = 'デザインシステム Design System 0123456789';
const paragraph =
  'デジタル庁デザインシステムは、誰もが使いやすいウェブサイトをつくるための指針です。' +
  'Readable text has enough size, enough space between lines, and enough contrast.';

const sizes = Object.keys(typography.size).map(Number) as (keyof typeof typography.size)[];
const usedByComponents = [14, 16, 18, 20];

const section = { display: 'grid', gap: 12 } as const;
const heading = {
  margin: 0,
  fontSize: vars.fontSize[20],
  fontWeight: vars.fontWeight.bold,
} as const;
const note = { margin: 0, fontSize: vars.fontSize[14], color: vars.color.textSecondary } as const;
const token = {
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize[14],
  overflowWrap: 'anywhere',
} as const;
// Token name on the left, sample on the right. On a narrow screen the sample drops under the name.
const row = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
  alignItems: 'baseline',
  columnGap: 24,
  rowGap: 4,
  padding: '12px 0',
  borderTop: `1px solid ${vars.color.borderSubtle}`,
  overflowWrap: 'anywhere',
} as const;
const list = { margin: 0, padding: 0, listStyle: 'none' } as const;

/**
 * The typography of the theme, as the components use it.
 * To change any of it, edit `src/theme/typography.ts`: that file is the only place these values live.
 */
function Typography() {
  return (
    <div
      style={{
        display: 'grid',
        gap: 40,
        maxWidth: 960,
        fontFamily: vars.font.sans,
        color: vars.color.text,
        lineHeight: vars.lineHeight.base,
      }}
    >
      <section style={section} aria-labelledby="type-family">
        <h2 id="type-family" style={heading}>
          Typefaces
        </h2>
        <p style={note}>
          Loaded by <code style={token}>mzj-ui-kit/fonts.css</code>. Noto Sans JP has no hangul:
          Korean text falls back to the device font unless you add a Korean family.
        </p>
        <ul style={list}>
          <li style={row}>
            <code style={token}>vars.font.sans</code>
            <span>
              <span style={{ display: 'block', fontSize: vars.fontSize[24] }}>{sample}</span>
              <span style={note}>{typography.family.sans}. All text.</span>
            </span>
          </li>
          <li style={row}>
            <code style={token}>vars.font.mono</code>
            <span>
              <span
                style={{
                  display: 'block',
                  fontSize: vars.fontSize[24],
                  fontFamily: vars.font.mono,
                }}
              >
                main · a3f7c1d 0123456789
              </span>
              <span style={note}>
                {typography.family.mono}. Code, ids, and numbers that should line up.
              </span>
            </span>
          </li>
        </ul>
      </section>

      <section style={section} aria-labelledby="type-size">
        <h2 id="type-size" style={heading}>
          Sizes
        </h2>
        <p style={note}>
          Named by their size in px. Stored in rem, so they grow with the reader&apos;s browser
          setting. Nothing is smaller than 14; body text is 16.
        </p>
        <ul style={list}>
          {sizes.map((size) => (
            <li key={size} style={row}>
              <span>
                <code style={token}>vars.fontSize[{size}]</code>
                <span style={{ ...note, display: 'block' }}>
                  {typography.size[size]}
                  {usedByComponents.includes(size) && ' · used by components'}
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

      <section style={section} aria-labelledby="type-weight">
        <h2 id="type-weight" style={heading}>
          Weights
        </h2>
        <ul style={list}>
          <li style={row}>
            <code style={token}>vars.fontWeight.normal</code>
            <span style={{ fontSize: vars.fontSize[18], fontWeight: vars.fontWeight.normal }}>
              {sample} ({typography.weight.normal}) Text.
            </span>
          </li>
          <li style={row}>
            <code style={token}>vars.fontWeight.bold</code>
            <span style={{ fontSize: vars.fontSize[18], fontWeight: vars.fontWeight.bold }}>
              {sample} ({typography.weight.bold}) Labels, headings, emphasis.
            </span>
          </li>
        </ul>
      </section>

      <section style={section} aria-labelledby="type-leading">
        <h2 id="type-leading" style={heading}>
          Line heights
        </h2>
        <ul style={list}>
          {(['tight', 'base', 'loose'] as const).map((name) => (
            <li key={name} style={row}>
              <span>
                <code style={token}>vars.lineHeight.{name}</code>
                <span style={{ ...note, display: 'block' }}>{typography.lineHeight[name]}</span>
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
