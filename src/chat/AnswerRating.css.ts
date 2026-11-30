import { style } from '@vanilla-extract/css';
import { row, stack, text } from '../theme/common.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

export const root = style({
  ...stack(vars.space[12]),
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const ask = style({ ...row(vars.space[8]), flexWrap: 'wrap' });
export const question = style({
  ...text.caption,
  color: vars.color.textSecondary,
  marginRight: vars.space[8],
});
export const explain = style({ ...stack(vars.space[8]), maxWidth: proportion.narrow });
export const thanks = style({
  margin: 0,
  fontFamily: vars.font.sans,
  ...text.caption,
  color: vars.color.textSecondary,
});
