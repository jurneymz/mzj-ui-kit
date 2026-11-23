import { style } from '@vanilla-extract/css';
import { stack, text } from './common.css';
import { vars } from './tokens.css';

/** Styles of the colour palette page. Storybook only. */

export const page = style({
  ...stack(vars.space[24]),
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const groupTitle = style({ margin: `0 0 ${vars.space[8]}`, ...text.label });
export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
  gap: vars.space[12],
});
export const swatch = style({
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: vars.radius[8],
  overflow: 'hidden',
});
export const chip = style({ height: 48 });
export const name = style({
  padding: `6px ${vars.space[8]}`,
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size,
  overflowWrap: 'anywhere', // long names wrap instead of being cut off when the text is enlarged
});
