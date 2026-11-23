import { style } from '@vanilla-extract/css';
import { stack, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

export const list = style({ margin: 0, fontFamily: vars.font.sans, color: vars.color.text });
export const item = style({
  ...stack(vars.space[4]),
  padding: `${vars.space[12]} 0`,
  borderBottom: `1px solid ${vars.color.borderSubtle}`,
  selectors: { '&:last-child': { borderBottom: 'none' } },
});
export const label = style({ ...text.caption, color: vars.color.textSecondary });
export const value = style({ margin: 0, ...text.body, overflowWrap: 'anywhere' });
