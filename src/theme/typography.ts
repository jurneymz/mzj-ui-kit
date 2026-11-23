import dads from '@digital-go-jp/design-tokens';

const value = (token: { $value?: unknown }) => String(token.$value);

/**
 * Typography of the library: the typefaces, the size steps, the weights and the line heights.
 * Defaults are the DADS tokens. To change the type of a project, edit the values here and nothing else;
 * every component reads them through the theme (`vars.font`, `vars.fontSize`, ...).
 *
 * Rules that come from DADS, worth keeping when you change something:
 * - Text is 14px or larger. 16px is the size for body text.
 * - Sizes are in rem, so they follow the reader's browser setting.
 * - Two weights only: 400 for text, 700 for emphasis and headings.
 * - Body text needs a line height of 150% or more.
 */
export const typography = {
  /** Change the family here if a project uses its own typeface, and load that typeface yourself. */
  family: {
    sans: value(dads.FontFamily.Sans),
    mono: value(dads.FontFamily.Mono),
  },

  /**
   * Size steps, named by their size in px at the default browser setting.
   * 14 to 20 are used by the components; 22 and up are for headings and display text in pages.
   */
  size: {
    14: value(dads.FontSize[14]),
    16: value(dads.FontSize[16]),
    17: value(dads.FontSize[17]),
    18: value(dads.FontSize[18]),
    20: value(dads.FontSize[20]),
    22: value(dads.FontSize[22]),
    24: value(dads.FontSize[24]),
    26: value(dads.FontSize[26]),
    28: value(dads.FontSize[28]),
    32: value(dads.FontSize[32]),
    36: value(dads.FontSize[36]),
    45: value(dads.FontSize[45]),
    48: value(dads.FontSize[48]),
    57: value(dads.FontSize[57]),
    64: value(dads.FontSize[64]),
  },

  weight: {
    normal: value(dads.FontWeight[400]),
    bold: value(dads.FontWeight[700]),
  },

  lineHeight: {
    /** One-line labels and large headings. */
    tight: value(dads.LineHeight[130]),
    /** Body text and anything that can wrap. */
    base: value(dads.LineHeight[150]),
    /** Long reading text. */
    loose: value(dads.LineHeight[170]),
  },
};
