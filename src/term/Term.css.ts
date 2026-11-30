import { style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

export const root = style({ position: 'relative', display: 'inline-block' });

/** Reads as part of the sentence. The dotted line says "there is more here". */
export const word = style({
  padding: 0,
  border: 'none',
  borderRadius: vars.radius[4],
  background: 'none',
  font: 'inherit',
  color: 'inherit',
  textDecoration: 'underline dotted',
  textUnderlineOffset: 3,
  cursor: 'help',
  ...focusRing,
});

/** Above the word, starting at its left edge. The padding at the bottom bridges the gap for the pointer. */
export const tip = style({
  position: 'absolute',
  bottom: '100%',
  left: 0,
  zIndex: 10,
  boxSizing: 'border-box',
  width: 'max-content',
  maxWidth: `min(${proportion.sidebar}, 80vw)`,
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
  boxShadow: vars.elevation[4],
  selectors: { '&[hidden]': { display: 'none' } },
  '@media': { [forcedColors]: { borderColor: 'CanvasText' } },
});
