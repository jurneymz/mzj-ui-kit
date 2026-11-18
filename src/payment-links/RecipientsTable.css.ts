import { style } from '@vanilla-extract/css';
import { vars } from '../theme/tokens.css';

export const name = style({ display: 'flex', alignItems: 'center', gap: vars.space[12] });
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
