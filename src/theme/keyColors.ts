/** The six colours that make up a key colour. Everything else in the theme stays the same. */
export interface KeyColor {
  /** Background of the main button, checked boxes, progress. White text sits on it. */
  fill: string;
  fillHover: string;
  fillActive: string;
  /** Text and outlines in the key colour, on a white or `subtle` background. */
  text: string;
  /** Pale background behind hovered or highlighted things. */
  subtle: string;
  subtleActive: string;
}

/**
 * Ready-made key colours for `KeyColorScope`.
 *
 * `blue` is the DADS key colour and the default of this library. The others are steps of the DADS
 * primitive colour scales (fill and text 800, hover 900, active 1000, pale 50 and 100; green and orange
 * start one step darker so they stay readable). `ink` is the near-black of the keio-rinri-assist mock.
 *
 * Every one keeps 4.5:1 or better for white on `fill`, and for `text` on white, `subtle` and
 * `subtleActive`. The values are written out (not read from the token package) so that using a preset
 * does not pull the whole token package into an app.
 */
export const keyColors = {
  blue: {
    fill: '#0031d8',
    fillHover: '#0017c1',
    fillActive: '#00118f',
    text: '#0031d8',
    subtle: '#e8f1fe',
    subtleActive: '#d9e6ff',
  },
  lightBlue: {
    fill: '#0066be',
    fillHover: '#0055ad',
    fillActive: '#00428c',
    text: '#0066be',
    subtle: '#f0f9ff',
    subtleActive: '#dcf0ff',
  },
  green: {
    fill: '#115a36',
    fillHover: '#0c472a',
    fillActive: '#08351f',
    text: '#115a36',
    subtle: '#e6f5ec',
    subtleActive: '#c2e5d1',
  },
  purple: {
    fill: '#5c10be',
    fillHover: '#5109ad',
    fillActive: '#41048e',
    text: '#5c10be',
    subtle: '#f1eafa',
    subtleActive: '#ecddff',
  },
  magenta: {
    fill: '#aa00aa',
    fillHover: '#8b008b',
    fillActive: '#6c006c',
    text: '#aa00aa',
    subtle: '#f3e5f4',
    subtleActive: '#ffd0ff',
  },
  orange: {
    fill: '#ac3e00',
    fillHover: '#8b3200',
    fillActive: '#6d2700',
    text: '#ac3e00',
    subtle: '#ffeee2',
    subtleActive: '#ffdfca',
  },
  ink: {
    fill: '#333333',
    fillHover: '#1a1a1a',
    fillActive: '#000000',
    text: '#333333',
    subtle: '#f2f2f2',
    subtleActive: '#e6e6e6',
  },
} satisfies Record<string, KeyColor>;

export type KeyColorName = keyof typeof keyColors;
