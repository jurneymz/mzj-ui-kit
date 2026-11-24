import { style, styleVariants } from '@vanilla-extract/css';
import { centered, stack, text } from './common.css';
import { vars } from './tokens.css';

/**
 * One token: its name, a sample at the real size, and when to use it.
 * Three columns, centred on the sample. On a narrow screen they stack, name first.
 */
export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) 176px minmax(0, 2fr)',
  alignItems: 'center',
  columnGap: vars.space[24],
  rowGap: vars.space[8],
  padding: `${vars.space[16]} 0`,
  borderTop: `1px solid ${vars.color.borderSubtle}`,
  '@media': { '(max-width: 640px)': { gridTemplateColumns: 'minmax(0, 1fr)' } },
});
/** The text under a heading: one point per line, and lines short enough to read. */
export const lead = style({ ...stack(vars.space[4]), maxWidth: '80ch' });
// `pretty` keeps a single word from being left alone on the last line.
export const point = style({
  margin: 0,
  ...text.body,
  color: vars.color.textSecondary,
  textWrap: 'pretty',
});

export const sample = style({ display: 'flex', alignItems: 'center' });
export const use = style([point]);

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
  width: '100%',
  borderRadius: vars.radius[8],
  border: `1px solid ${vars.color.border}`,
});
export const control = styleVariants({
  sm: [bar, { height: vars.size.control.sm }],
  md: [bar, { height: vars.size.control.md }],
  lg: [bar, { height: vars.size.control.lg }],
});
