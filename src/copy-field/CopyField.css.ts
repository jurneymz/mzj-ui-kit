import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { centered, stack, text } from '../theme/common.css';

export const root = style({ ...stack(vars.space[8]), fontFamily: vars.font.sans });
export const label = style({
  ...text.label,
  color: vars.color.text,
});
export const control = style({ position: 'relative' });
export const input = style({
  boxSizing: 'border-box',
  width: '100%',
  height: vars.size.control.md,
  padding: `0 52px 0 ${vars.space[16]}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
  ...text.body,
  textOverflow: 'ellipsis',
  ...focusRing,
});
export const copy = style({
  position: 'absolute',
  top: 2,
  right: 2,
  width: vars.size.target,
  height: vars.size.target,
  ...centered,
  padding: 0,
  border: 0,
  borderRadius: '6px',
  background: 'transparent',
  color: vars.color.text,
  cursor: 'pointer',
  selectors: {
    '&:hover': { background: vars.color.surfaceHover },
    '&:active': { background: vars.color.track }, // pressed: the feedback a touch screen gives
  },
  ...focusRing,
});
export const status = style({
  minHeight: 21,
  margin: 0,
  ...text.caption,
  color: vars.color.successText,
});
