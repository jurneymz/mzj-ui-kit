import { style } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/** The words and the bar on one line; the bar takes the room that is left. */
export const root = style({
  ...row(vars.space[12]),
  minWidth: 0,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const words = style({ flex: 'none', ...text.body, fontVariantNumeric: 'tabular-nums' });
/** The bar itself is the one of `UsageMeter`; here it only gets its place in the line. */
export const bar = style({ flex: 1, minWidth: '4em' });
