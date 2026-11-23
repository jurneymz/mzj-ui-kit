import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const field = style({ display: 'grid', gap: vars.space[8], fontFamily: vars.font.sans });
export const label = style({
  fontSize: vars.text.label.size,
  fontWeight: vars.text.label.weight,
  color: vars.color.text,
});
export const control = style({ position: 'relative' });
export const input = style({
  boxSizing: 'border-box',
  width: '100%',
  height: 48,
  padding: `0 52px 0 ${vars.space[16]}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
  fontSize: vars.text.body.size,
  textOverflow: 'ellipsis',
  ...focusRing,
});
export const copy = style({
  position: 'absolute',
  top: 2,
  right: 2,
  width: 44,
  height: 44,
  display: 'grid',
  placeItems: 'center',
  padding: 0,
  border: 0,
  borderRadius: '6px',
  background: 'transparent',
  color: vars.color.text,
  cursor: 'pointer',
  ':hover': { background: vars.color.surfaceHover },
  ...focusRing,
});
export const status = style({
  minHeight: 21,
  margin: 0,
  fontSize: vars.text.caption.size,
  color: vars.color.successText,
});
