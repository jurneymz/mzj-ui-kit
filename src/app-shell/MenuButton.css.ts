import { style } from '@vanilla-extract/css';
import { row } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** Follows the DADS React example (HamburgerMenuButton.tsx), grown to the 44px press target. */
export const root = style({
  ...row(vars.space[4]),
  flex: 'none',
  minHeight: vars.size.target,
  padding: `${vars.space[4]} ${vars.space[12]}`,
  border: 'none',
  borderRadius: vars.radius[6],
  background: 'none',
  fontFamily: vars.font.sans,
  fontSize: vars.fontSize[16],
  lineHeight: 1,
  color: vars.color.text,
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  ':hover': { background: vars.color.surfaceHover, textDecoration: 'underline' },
});
