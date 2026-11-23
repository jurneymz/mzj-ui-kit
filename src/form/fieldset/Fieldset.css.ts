import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../../theme/tokens.css';
import { stack, text } from '../../theme/common.css';

export const fieldset = style({
  ...stack(vars.space[8]),
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 0,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

export const legend = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  columnGap: vars.space[8],
  padding: 0,
  // A legend ignores the grid gap of its fieldset in some browsers, so it carries its own.
  marginBottom: vars.space[8],
  ...text.label,
});

export const items = styleVariants({
  vertical: { display: 'grid', justifyItems: 'start' },
  horizontal: { display: 'flex', flexWrap: 'wrap', columnGap: vars.space[24] },
});
