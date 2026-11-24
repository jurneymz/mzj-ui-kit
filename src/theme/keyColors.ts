/**
 * The eight colours that make up a key colour. Everything else in the theme stays the same.
 * The steps in brackets are the DADS key colour steps each one stands for.
 */
export interface KeyColor {
  /** Background of the main button, checked boxes, progress (900). White text sits on it. */
  fill: string;
  /** `fill` hovered (1000). Also the text of an outline button or a link while hovered. */
  fillHover: string;
  /** `fill` pressed (1200). */
  fillActive: string;
  /** Text and outlines in the key colour, on a white or pale background (900). */
  text: string;
  /** Palest background: a text button hovered (50). */
  subtle: string;
  /** A text button pressed, the current item of a menu (100). */
  subtleActive: string;
  /** An outline button hovered (200). */
  tint: string;
  /** An outline button pressed (300). */
  tintActive: string;
}

/**
 * Ready-made key colours for `KeyColorScope`.
 *
 * `blue` is the DADS key colour and the default of this library. The others are the same steps
 * (900, 1000, 1200, 50, 100, 200, 300) of the other DADS primitive colour scales. `ink` is a
 * neutral near-black on the DADS grey scale.
 *
 * Every one keeps 4.5:1 or better for white on `fill`, for `text` on white, `subtle` and
 * `subtleActive`, and for `fillHover` on `tint`. The values are written out (not read from the token
 * package) so that using a preset does not pull the whole token package into an app.
 */
export const keyColors = {
  blue: {
    fill: '#0017c1',
    fillHover: '#00118f',
    fillActive: '#000060',
    text: '#0017c1',
    subtle: '#e8f1fe',
    subtleActive: '#d9e6ff',
    tint: '#c5d7fb',
    tintActive: '#9db7f9',
  },
  lightBlue: {
    fill: '#0055ad',
    fillHover: '#00428c',
    fillActive: '#00234b',
    text: '#0055ad',
    subtle: '#f0f9ff',
    subtleActive: '#dcf0ff',
    tint: '#c0e4ff',
    tintActive: '#97d3ff',
  },
  green: {
    fill: '#115a36',
    fillHover: '#0c472a',
    fillActive: '#032213',
    text: '#115a36',
    subtle: '#e6f5ec',
    subtleActive: '#c2e5d1',
    tint: '#9bd4b5',
    tintActive: '#71c598',
  },
  purple: {
    fill: '#5109ad',
    fillHover: '#41048e',
    fillActive: '#21004b',
    text: '#5109ad',
    subtle: '#f1eafa',
    subtleActive: '#ecddff',
    tint: '#ddc2ff',
    tintActive: '#cda6ff',
  },
  magenta: {
    fill: '#8b008b',
    fillHover: '#6c006c',
    fillActive: '#3b003b',
    text: '#8b008b',
    subtle: '#f3e5f4',
    subtleActive: '#ffd0ff',
    tint: '#ffaeff',
    tintActive: '#ff8eff',
  },
  orange: {
    fill: '#ac3e00',
    fillHover: '#8b3200',
    fillActive: '#541e00',
    text: '#ac3e00',
    subtle: '#ffeee2',
    subtleActive: '#ffdfca',
    tint: '#ffc199',
    tintActive: '#ffa66d',
  },
  ink: {
    fill: '#333333',
    fillHover: '#1a1a1a',
    fillActive: '#000000',
    text: '#333333',
    subtle: '#f2f2f2',
    subtleActive: '#e6e6e6',
    tint: '#cccccc',
    tintActive: '#b3b3b3',
  },
} satisfies Record<string, KeyColor>;

export type KeyColorName = keyof typeof keyColors;
