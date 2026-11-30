import { style } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/** The DADS page navigation: previous, "3 / 10", next, in a row with 16px between them. */
// In the middle of its place, so it is centred under a table or a list of any width.
export const root = style({
  ...row(vars.space[16]),
  justifyContent: 'center',
  flexWrap: 'wrap',
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
/** Wide enough for "10 / 10", so the buttons do not move as the number grows. */
export const counter = style({
  minWidth: '3.75em',
  ...text.body,
  lineHeight: 1,
  textAlign: 'center',
  whiteSpace: 'nowrap',
  fontVariantNumeric: 'tabular-nums',
  color: vars.color.textStrong,
});
