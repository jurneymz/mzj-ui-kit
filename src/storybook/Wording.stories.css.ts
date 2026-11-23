import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** Link in the wording guide. Storybook only. */
export const link = style({
  color: vars.color.keyText,
  textUnderlineOffset: 3,
  ...focusRing,
});
