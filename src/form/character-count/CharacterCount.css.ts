import { style, styleVariants } from '@vanilla-extract/css';
import { text } from '../../theme/common.css';
import { vars } from '../../theme/tokens.css';

const base = style({
  margin: 0,
  fontFamily: vars.font.sans,
  ...text.caption,
  fontVariantNumeric: 'tabular-nums',
  // As tall as a line of the error it may stand beside, so the two sit on one baseline.
  lineHeight: vars.text.body.lineHeight,
  textAlign: 'end',
  whiteSpace: 'nowrap',
});
export const root = styleVariants({
  within: [base, { color: vars.color.textSecondary }],
  // Over the limit: the colour of an error and bold, and the words for screen readers say it too.
  over: [base, { color: vars.color.error, fontWeight: vars.fontWeight.bold }],
});
