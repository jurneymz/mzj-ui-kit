import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../../theme/tokens.css';

export const field = style({
  display: 'grid',
  gap: vars.space[8],
  minWidth: 0,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

const labelBase = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  columnGap: vars.space[8],
  fontWeight: vars.fontWeight.bold,
  lineHeight: vars.lineHeight.base,
  color: vars.color.text,
});
export const label = styleVariants({
  lg: [labelBase, { fontSize: vars.fontSize[18] }],
  md: [labelBase, { fontSize: vars.fontSize[16] }],
  sm: [labelBase, { fontSize: vars.fontSize[14] }],
});

export const required = style({
  fontSize: vars.fontSize[14],
  fontWeight: vars.fontWeight.normal,
  color: vars.color.errorText,
});

export const description = style({
  margin: 0,
  fontSize: vars.fontSize[16],
  lineHeight: vars.lineHeight.base,
  color: vars.color.textSecondary,
});

export const error = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[4],
  margin: 0,
  fontSize: vars.fontSize[16],
  lineHeight: vars.lineHeight.base,
  color: vars.color.errorText,
});
// Lines the 16px icon up with the first line of text (16px x 1.5 line height = 24px).
export const errorIcon = style({ flex: 'none', marginTop: 4 });
