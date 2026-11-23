import { style } from '@vanilla-extract/css';
import { vars } from '../theme/tokens.css';
import { stack } from '../theme/common.css';

export const hero = style({
  borderRadius: vars.radius[16],
  background: vars.color.surfaceSubtle,
  overflow: 'hidden',
});
export const heroText = style({ padding: `0 ${vars.space[16]} ${vars.space[24]}` });
export const content = style({
  ...stack(vars.space[8]),
  padding: `${vars.space[24]} ${vars.space[16]} ${vars.space[16]}`,
});
