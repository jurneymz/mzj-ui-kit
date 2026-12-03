import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** The DADS link, in brackets. The padding makes it wide enough to press between words. */
export const root = style({
  padding: `0 ${vars.space[4]}`,
  borderRadius: vars.radius[4],
  color: vars.color.keyHover,
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  fontVariantNumeric: 'tabular-nums',
  ...focusRing,
  ':hover': {
    color: vars.color.keyText,
    textDecorationThickness: 3,
    textDecorationSkipInk: 'none',
  },
});
