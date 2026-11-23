import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const group = style({ display: 'grid', gap: vars.space[8], fontFamily: vars.font.sans });
export const heading = style({
  margin: 0,
  fontSize: vars.text.label.size,
  fontWeight: vars.text.label.weight,
  color: vars.color.text,
});
export const list = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(64px, 1fr))',
  gap: vars.space[4],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});
export const target = style({
  display: 'grid',
  justifyItems: 'center',
  gap: vars.space[4],
  padding: `${vars.space[8]} ${vars.space[4]}`,
  borderRadius: vars.radius[8],
  color: vars.color.text,
  fontSize: vars.text.caption.size,
  lineHeight: vars.lineHeight.tight,
  textAlign: 'center',
  textDecoration: 'none',
  ':hover': { background: vars.color.surfaceHover, textDecoration: 'underline' },
  ...focusRing,
});
export const tile = style({
  width: 48,
  height: 48,
  display: 'grid',
  placeItems: 'center',
  borderRadius: vars.radius[12],
  background: vars.color.keySubtle,
  color: vars.color.keyText,
});
