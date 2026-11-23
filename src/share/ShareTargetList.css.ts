import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { listReset, stack, text } from '../theme/common.css';

export const group = style({ ...stack(vars.space[8]), fontFamily: vars.font.sans });
export const heading = style({
  margin: 0,
  ...text.label,
  color: vars.color.text,
});
export const list = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(64px, 1fr))',
  gap: vars.space[4],
  ...listReset,
});
export const target = style({
  display: 'grid',
  justifyItems: 'center',
  gap: vars.space[4],
  padding: `${vars.space[8]} ${vars.space[4]}`,
  borderRadius: vars.radius[8],
  color: vars.color.text,
  ...text.caption,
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
