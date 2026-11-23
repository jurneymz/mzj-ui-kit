import dads from '@digital-go-jp/design-tokens';

const value = (token: { $value?: unknown }) => String(token.$value);

/**
 * Typography of the library: the typefaces, the text styles by purpose, and the steps they are built from.
 * Defaults are the DADS tokens. To change the type of a project, edit the values here and nothing else;
 * every component reads them through the theme (`vars.text.body.size`, `vars.font.sans`, ...).
 *
 * Rules that come from DADS, worth keeping when you change something:
 * - Text is 14px or larger. 16px is the size for body text.
 * - Sizes are in rem, so they follow the reader's browser setting.
 * - Two weights only: 400 for text, 700 for emphasis and headings.
 * - Body text needs a line height of 150% or more.
 */
const family = {
  sans: value(dads.FontFamily.Sans),
  mono: value(dads.FontFamily.Mono),
};

/**
 * Size steps, named by their size in px at the default browser setting.
 * Components do not pick from this list directly: they use a text style below.
 */
const size = {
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
};

const weight = {
  normal: value(dads.FontWeight[400]),
  bold: value(dads.FontWeight[700]),
};

const lineHeight = {
  /** One-line labels and large headings. */
  tight: value(dads.LineHeight[130]),
  /** Body text and anything that can wrap. */
  base: value(dads.LineHeight[150]),
  /** Long reading text. */
  loose: value(dads.LineHeight[170]),
};

/** One text style: which size step, which weight, which line height. */
const style = (
  step: keyof typeof size,
  thickness: keyof typeof weight,
  leading: keyof typeof lineHeight,
) => ({ size: size[step], weight: weight[thickness], lineHeight: lineHeight[leading] });

/**
 * Text styles by purpose. This is what components use, so changing a line here changes every place
 * with that purpose: make all supporting text 16px by editing `caption`, and so on.
 */
const text = {
  /** Running text, values typed into inputs, table cells. */
  body: style(16, 'normal', 'base'),
  /** Body text one step up: the large size of checkboxes and radios. */
  bodyLarge: style(18, 'normal', 'base'),
  /** Supporting text: hints under a value, timestamps, file sizes, "Required". */
  caption: style(14, 'normal', 'base'),
  /** Names of things you act on or fill in: button text, field labels, legends. */
  label: style(16, 'bold', 'base'),
  /** The large field label, and the title of a compact card. */
  labelLarge: style(18, 'bold', 'base'),
  /** Table headers, status badges, step names. */
  labelSmall: style(14, 'bold', 'base'),
  /** Title of a dialog or a section. */
  title: style(20, 'bold', 'tight'),
  /** Page headings. Not used by the components; here so pages share the same steps. */
  headingMedium: style(24, 'bold', 'tight'),
  headingLarge: style(32, 'bold', 'tight'),
};

export const typography = { family, size, weight, lineHeight, text };
