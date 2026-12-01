import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../../theme/tokens.css';
import { stack, text } from '../../theme/common.css';

export const root = style({
  ...stack(vars.space[8]),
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
  ...text.caption,
  color: vars.color.errorText,
});

export const description = style({
  margin: 0,
  ...text.body,
  color: vars.color.textSecondary,
});

export const error = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[4],
  margin: 0,
  ...text.body,
  color: vars.color.errorText,
});
// Lines the 16px icon up with the first line of text (16px x 1.5 line height = 24px).
export const errorIcon = style({ flex: 'none', marginTop: 4 });

/** Under the control when there is a count: the error from the left, the count at the right. */
export const below = style({ display: 'flex', alignItems: 'flex-start', gap: vars.space[16] });
export const belowError = style({ flex: 1, minWidth: 0 });
/** Keeps to the right with or without an error beside it, and never wraps. */
export const belowCount = style({ flex: 'none', marginLeft: 'auto' });
