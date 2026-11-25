import { style, styleVariants } from '@vanilla-extract/css';
import { centered } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

const base = style({
  ...centered,
  flex: 'none',
  boxSizing: 'border-box',
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius.full,
  background: vars.color.track,
  fontFamily: vars.font.sans,
  fontWeight: vars.fontWeight.bold,
  lineHeight: 1,
  color: vars.color.text,
});

export const root = styleVariants({
  sm: [base, { width: vars.size.icon.md, height: vars.size.icon.md, fontSize: vars.fontSize[14] }],
  md: [base, { width: vars.size.icon.lg, height: vars.size.icon.lg, fontSize: vars.fontSize[14] }],
  lg: [base, { width: vars.size.icon.xl, height: vars.size.icon.xl, fontSize: vars.fontSize[16] }],
});
