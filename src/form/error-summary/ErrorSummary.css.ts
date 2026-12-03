import { style } from '@vanilla-extract/css';
import { listReset, stack, text as textStyle } from '../../theme/common.css';
import { focusRing } from '../../theme/focus.css';
import { vars } from '../../theme/tokens.css';

export const root = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[12],
  padding: vars.space[16],
  border: `3px solid ${vars.color.error}`, // the same frame as an error Banner
  borderRadius: vars.radius[12],
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const text = style({ ...stack(vars.space[8]), flex: 1, minWidth: 0 });
export const title = style({ margin: 0, ...textStyle.label, color: vars.color.textStrong });
export const list = style({ ...listReset, ...stack(vars.space[4]) });
/** A button that looks like a link: it moves focus, it does not go to another page. */
export const link = style({
  padding: 0,
  border: 'none',
  borderRadius: vars.radius[4],
  background: 'none',
  font: 'inherit',
  ...textStyle.body,
  color: vars.color.errorText,
  textAlign: 'left',
  textDecoration: 'underline',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  ':hover': { textDecorationThickness: 3, textDecorationSkipInk: 'none' },
});
