import { style } from '@vanilla-extract/css';
import { vars } from '../theme/tokens.css';
import { row } from '../theme/common.css';

export const name = style({ ...row(vars.space[12]) });
export const avatar = style({
  width: 32,
  height: 32,
  flex: 'none',
  display: 'grid',
  placeItems: 'center',
  borderRadius: vars.radius.full,
  background: vars.color.surfaceSubtle,
  color: vars.color.text,
});
