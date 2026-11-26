import { style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

export const root = style({
  flex: 'none',
  fontFamily: vars.font.sans,
  ...text.caption,
  color: vars.color.textSecondary,
  whiteSpace: 'nowrap',
});
export const number = style({
  fontWeight: vars.fontWeight.bold,
  color: vars.color.text,
  // Digits of equal width, so a column of scores lines up.
  fontVariantNumeric: 'tabular-nums',
});
