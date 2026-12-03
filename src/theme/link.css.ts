import { style } from '@vanilla-extract/css';
import { focusRing } from './focus.css';
import { vars } from './tokens.css';

/**
 * The DADS link: underlined, one step darker than the key colour, and a thicker underline when
 * pointed at. For a link in running text or in a row of links.
 * The thick underline runs through the tails of g, p and y: broken up around them it looks torn.
 */
export const link = style({
  borderRadius: vars.radius[4],
  color: vars.color.keyHover,
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  ...focusRing,
  ':hover': {
    color: vars.color.keyText,
    textDecorationThickness: 3,
    textDecorationSkipInk: 'none',
  },
});
