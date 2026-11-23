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
  fontWeight: vars.text.label.weight,
  lineHeight: vars.text.label.lineHeight,
  color: vars.color.text,
});
export const label = styleVariants({
  lg: [labelBase, { fontSize: vars.text.labelLarge.size }],
  md: [labelBase, { fontSize: vars.text.label.size }],
  sm: [labelBase, { fontSize: vars.text.labelSmall.size }],
});

export const required = style({
  fontSize: vars.text.caption.size,
  fontWeight: vars.text.caption.weight,
  color: vars.color.errorText,
});

export const description = style({
  margin: 0,
  fontSize: vars.text.body.size,
  lineHeight: vars.text.body.lineHeight,
  color: vars.color.textSecondary,
});

export const error = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[4],
  margin: 0,
  fontSize: vars.text.body.size,
  lineHeight: vars.text.body.lineHeight,
  color: vars.color.errorText,
});
// Lines the 16px icon up with the first line of text (16px x 1.5 line height = 24px).
export const errorIcon = style({ flex: 'none', marginTop: 4 });
