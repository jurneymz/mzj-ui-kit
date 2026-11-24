import { style } from '@vanilla-extract/css';
import { stack, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

export const root = style({
  ...stack(vars.space[12]),
  justifyItems: 'start',
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
/** The DADS "complete" icon, in the success colour. */
export const mark = style({
  width: vars.size.icon.xl,
  height: vars.size.icon.xl,
  color: vars.color.success,
});
export const title = style({
  margin: 0,
  ...text.headingMedium,
  color: vars.color.textStrong,
  // Focused by script only (never by Tab), to move reading to the result. It is not a control, so no ring.
  outline: 'none',
});
export const body = style({ ...text.body, ...stack(vars.space[16]), justifySelf: 'stretch' });
export const actions = style({ display: 'flex', flexWrap: 'wrap', gap: vars.space[12] });
