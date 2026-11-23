import { style } from '@vanilla-extract/css';
import { vars } from '../theme/tokens.css';

export const scroll = style({ overflowX: 'auto' });
export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontFamily: vars.font.sans,
  fontSize: vars.text.body.size,
  lineHeight: vars.text.body.lineHeight,
  color: vars.color.text,
});
export const caption = style({
  padding: `0 ${vars.space[16]} ${vars.space[16]}`,
  textAlign: 'left',
  fontSize: vars.text.body.size,
  color: vars.color.textSecondary,
});
export const headCell = style({
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.border}`,
  textAlign: 'left',
  fontSize: vars.text.labelSmall.size,
  fontWeight: vars.text.labelSmall.weight,
  color: vars.color.text,
  whiteSpace: 'nowrap',
});
export const row = style({
  transition: `background-color ${vars.motion.fast}`,
  ':hover': { background: vars.color.surfaceHover },
});
export const cell = style({
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.borderSubtle}`,
  verticalAlign: 'middle',
});
export const secondary = style({
  display: 'block',
  fontSize: vars.text.caption.size,
  color: vars.color.textSecondary,
});
