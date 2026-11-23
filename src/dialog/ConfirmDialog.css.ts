import { style } from '@vanilla-extract/css';
import { vars } from '../theme/tokens.css';

export const header = style({ padding: `${vars.space[16]} ${vars.space[16]} ${vars.space[8]}` });
export const content = style({ padding: `${vars.space[8]} ${vars.space[16]}` });
export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  gap: vars.space[8],
  padding: vars.space[16],
});
