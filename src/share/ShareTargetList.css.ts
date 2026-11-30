import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { centered, listReset, stack, text } from '../theme/common.css';

export const root = style({ ...stack(vars.space[8]), fontFamily: vars.font.sans });
export const heading = style({
  margin: 0,
  ...text.label,
  color: vars.color.text,
});
export const list = style({
  ...listReset,
  ...stack(vars.space[4]),
  gridTemplateColumns: 'repeat(auto-fit, minmax(64px, 1fr))',
});
export const target = style({
  ...stack(vars.space[4]),
  justifyItems: 'center',
  padding: `${vars.space[8]} ${vars.space[4]}`,
  borderRadius: vars.radius[8],
  color: vars.color.text,
  ...text.caption,
  lineHeight: vars.lineHeight.tight,
  textAlign: 'center',
  textDecoration: 'none',
  selectors: {
    '&:hover': { background: vars.color.surfaceHover, textDecoration: 'underline' },
    '&:active': { background: vars.color.track }, // pressed: the feedback a touch screen gives
  },
  ...focusRing,
});
export const tile = style({
  width: vars.size.control.md,
  height: vars.size.control.md,
  ...centered,
  borderRadius: vars.radius[12],
  background: vars.color.keySubtle,
  color: vars.color.keyText,
});
