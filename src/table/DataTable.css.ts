import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { text } from '../theme/common.css';

export const root = style({ overflowX: 'auto', borderRadius: vars.radius[4], ...focusRing });
export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
});
export const caption = style({
  padding: `0 ${vars.space[16]} ${vars.space[16]}`,
  textAlign: 'left',
  ...text.body,
  color: vars.color.textSecondary,
});
export const headCell = style({
  // The DADS table header: a grey band with a black line under it.
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.focusOutline}`,
  background: vars.color.track,
  textAlign: 'left',
  ...text.label,
  color: vars.color.text,
  whiteSpace: 'nowrap',
});
export const row = style({
  transition: `background-color ${vars.motion.fast}`,
  ':hover': { background: vars.color.surfaceHover },
});
export const cell = style({
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.divider}`,
  verticalAlign: 'middle',
});
/** A row's header cell: a `th`, but it reads like the other cells. */
export const rowHeader = style([cell, { textAlign: 'left', fontWeight: 'inherit' }]);
export const secondary = style({
  display: 'block',
  ...text.caption,
  color: vars.color.textSecondary,
});
