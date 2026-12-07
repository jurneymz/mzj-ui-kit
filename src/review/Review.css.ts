import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, row, stack, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** The colour of each severity, dark enough for white digits on it and for text in it. */
const INK = { required: vars.color.errorText, recommended: vars.color.warningText };

/** The number of a finding in a filled circle: the same on its card and on its mark in the text. */
const numberBase = style({
  display: 'inline-grid',
  placeItems: 'center',
  flex: 'none',
  minWidth: '1.5em',
  height: '1.5em',
  borderRadius: vars.radius.full,
  color: vars.color.textOnFill,
  ...text.labelSmall,
  fontVariantNumeric: 'tabular-nums',
});
export const number = styleVariants(INK, (background) => [numberBase, { background }]);

/** The counts above the findings, on one line that wraps. */
export const summary = style({
  ...row(vars.space[24]),
  flexWrap: 'wrap',
  margin: 0,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const count = style({ ...row(vars.space[8]), alignItems: 'baseline' });
export const countLabel = style({ ...text.body });
const countNumberBase = style({ margin: 0, ...text.title, fontVariantNumeric: 'tabular-nums' });
export const countNumber = styleVariants({
  required: [countNumberBase, { color: INK.required }],
  recommended: [countNumberBase, { color: INK.recommended }],
  plain: [countNumberBase, { color: vars.color.textStrong }],
});

/** One group of findings: its heading, then the cards. */
export const group = style({
  ...stack(vars.space[12]),
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const groupHeading = style({
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  margin: 0,
  ...text.label,
});
export const groupNote = style({ color: vars.color.textSecondary });
export const list = style({ ...listReset, ...stack(vars.space[12]) });

/** A finding: a white box with the DADS line and no shadow. */
export const finding = style({
  ...stack(vars.space[8]),
  padding: vars.space[16],
  border: `1px solid ${vars.color.divider}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  // Jumped to from its mark in the text: it stops a little under the top of the window.
  scrollMarginTop: vars.space[24],
});
export const findingHead = style({ ...row(vars.space[8]), flexWrap: 'wrap' });
export const where = style({ ...text.caption, color: vars.color.textSecondary });
export const basis = style({ ...text.labelSmall, color: vars.color.text });
export const findingTitle = style({ margin: 0, ...text.label, color: vars.color.textStrong });
export const findingBody = style({ ...stack(vars.space[8]), ...text.body });

/**
 * The words in the text that a finding is about: its number, and a thick line under the words
 * in the colour of its severity. A link to the card of the finding.
 */
const markBase = style({
  display: 'inline',
  borderRadius: vars.radius[4],
  color: 'inherit',
  textDecoration: 'underline',
  textDecorationThickness: 3,
  textUnderlineOffset: 4,
  ...focusRing,
  ':hover': { background: vars.color.surfaceHover },
});
export const mark = styleVariants(INK, (textDecorationColor) => [
  markBase,
  { textDecorationColor },
]);
/** The number sits before the words, a little smaller than them. */
export const markNumber = style({ marginRight: vars.space[4], verticalAlign: 'text-bottom' });
