import { style, styleVariants } from '@vanilla-extract/css';
import { row, stack, text } from '../theme/common.css';
import { forcedColors, reducedMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const root = style({
  ...stack(vars.space[8]),
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

/** What is measured at the left, the numbers at the right, on one line that wraps. */
export const header = style({
  ...row(vars.space[16]),
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  alignItems: 'baseline',
});
export const label = style({ ...text.label, color: vars.color.textStrong });
export const numbers = style({ ...text.body, fontVariantNumeric: 'tabular-nums' });

/** A flat bar, as the progress of a file upload: 8px, no shine, no stripes. */
export const track = style({
  height: 8,
  borderRadius: vars.radius.full,
  background: vars.color.track,
  overflow: 'hidden',
  '@media': { [forcedColors]: { border: '1px solid CanvasText' } },
});
const fillBase = style({
  width: '100%',
  height: '100%',
  transformOrigin: 'left',
  transition: `transform ${vars.motion.change}`,
  '@media': {
    [reducedMotion]: { transition: 'none' },
    [forcedColors]: { background: 'Highlight' },
  },
});
export const fill = styleVariants({
  within: [fillBase, { background: vars.color.key }],
  near: [fillBase, { background: vars.color.warning }],
  over: [fillBase, { background: vars.color.error }],
});

/** Under the bar: how much is used, in words. The words carry the state; the colour only adds to it. */
const noteBase = style({ margin: 0, ...text.caption });
export const note = styleVariants({
  within: [noteBase, { color: vars.color.textSecondary }],
  near: [noteBase, { color: vars.color.warningText, fontWeight: vars.fontWeight.bold }],
  over: [noteBase, { color: vars.color.errorText, fontWeight: vars.fontWeight.bold }],
});
export const detail = style({ margin: 0, ...text.caption, color: vars.color.textSecondary });
