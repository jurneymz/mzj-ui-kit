import { style, styleVariants } from '@vanilla-extract/css';
import { centered } from './common.css';
import { vars } from './tokens.css';

const outline = `1px dashed ${vars.color.border}`;

/** A square the size of the press target, with the control inside it. */
export const target = style({
  ...centered,
  width: vars.size.target,
  height: vars.size.target,
  outline,
});

const bar = style({
  display: 'block',
  boxSizing: 'border-box',
  width: 160,
  borderRadius: vars.radius[8],
  border: `1px solid ${vars.color.border}`,
});
export const control = styleVariants({
  sm: [bar, { height: vars.size.control.sm }],
  md: [bar, { height: vars.size.control.md }],
  lg: [bar, { height: vars.size.control.lg }],
});
