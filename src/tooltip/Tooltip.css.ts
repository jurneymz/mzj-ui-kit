import { style, styleVariants } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';
import { enter } from '../theme/motion.css';

export const root = styleVariants({
  /** The tip is placed from this box. */
  self: { position: 'relative', display: 'inline-block' },
  /** The tip is placed from the nearest positioned box around this one. */
  container: { display: 'inline-block' },
});

/** A button that looks like whatever is put in it. */
export const trigger = style({
  padding: 0,
  border: 'none',
  borderRadius: vars.radius[4],
  background: 'none',
  font: 'inherit',
  color: 'inherit',
  cursor: 'help',
  ...focusRing,
});

/** Above what is pressed. The padding at the bottom bridges the gap for the pointer. */
const tipBase = style([
  enter.rise,
  {
    position: 'absolute',
    bottom: '100%',
    left: 0,
    zIndex: 10,
    boxSizing: 'border-box',
    width: 'max-content',
    marginBottom: vars.space[4],
    padding: `${vars.space[8]} ${vars.space[12]}`,
    border: '1px solid transparent', // becomes a visible edge in forced-colour modes
    borderRadius: vars.radius[8],
    background: vars.color.textStrong,
    color: vars.color.textOnFill,
    fontFamily: vars.font.sans,
    ...text.caption,
    textAlign: 'left',
    whiteSpace: 'pre-line', // a line break in the description is kept
    selectors: { '&[hidden]': { display: 'none' } },
    '@media': { [forcedColors]: { borderColor: 'CanvasText' } },
  },
]);
export const tip = styleVariants({
  self: [tipBase, { maxWidth: `min(${proportion.sidebar}, 80vw)` }],
  /** Never wider than the box it is placed from. */
  container: [tipBase, { maxWidth: '100%' }],
});
