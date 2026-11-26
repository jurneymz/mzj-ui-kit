import { style } from '@vanilla-extract/css';
import { stack, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

export const root = style({
  ...stack(vars.space[8]),
  justifyItems: 'start',
  padding: `${vars.space[24]} 0`,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const title = style({ margin: 0, ...text.title, color: vars.color.textStrong });
export const body = style({ margin: 0, ...text.body, color: vars.color.textSecondary });
export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[8],
  marginTop: vars.space[8],
});
