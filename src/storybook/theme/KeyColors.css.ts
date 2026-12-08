import { style } from '@vanilla-extract/css';
import { listReset, row, stack, text } from '../../theme/common.css';
import { vars } from '../../theme/tokens.css';

/** Styles of the key colour pages. Storybook only. */

export const page = style({
  ...stack(vars.space[40]),
  fontFamily: vars.font.sans,
  color: vars.color.text,
  lineHeight: vars.text.body.lineHeight,
});
export const section = style({ ...stack(vars.space[12]) });
export const heading = style({ margin: 0, ...text.title });
export const code = style({ fontFamily: vars.font.mono });
export const note = style({ margin: 0, ...text.caption, color: vars.color.textSecondary });

export const sample = style({ ...stack(vars.space[16]) });

export const swatches = style({
  ...listReset,
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[8],
});
export const swatch = style({ ...stack(vars.space[4]), justifyItems: 'center' });
export const chip = style({
  width: 72,
  height: 40,
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: vars.radius[8],
});
export const swatchName = style({ fontFamily: vars.font.mono, fontSize: vars.text.caption.size });

export const controls = style({ ...row(vars.space[16]), flexWrap: 'wrap' });
export const output = style({
  margin: 0,
  padding: vars.space[16],
  borderRadius: vars.radius[8],
  background: vars.color.surfaceSubtle,
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size,
  whiteSpace: 'pre-wrap',
});
