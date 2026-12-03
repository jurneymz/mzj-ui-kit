import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { forcedColors, reducedMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const root = style({ position: 'relative', display: 'inline-flex', flex: 'none' });

/**
 * The same box as the list of `Combobox`: a border, 8px corners, the DADS elevation for something
 * that opens over the page. It hangs from the right edge of its button, so it stays inside a
 * sidebar or a table.
 */
const appear = keyframes({
  from: { opacity: 0, transform: 'translateY(-4px)' },
  to: { opacity: 1, transform: 'none' },
});

export const menu = style({
  position: 'absolute',
  zIndex: 10,
  top: `calc(100% + ${vars.space[4]})`,
  right: 0,
  boxSizing: 'border-box',
  minWidth: '10em',
  maxWidth: 'min(18em, 90vw)',
  padding: `${vars.space[4]} 0`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  boxShadow: vars.elevation[4],
  fontFamily: vars.font.sans,
  animation: `${appear} ${vars.motion.enter}`,
  '@media': { [reducedMotion]: { animation: 'none' } },
});

const itemBase = style({
  ...row(vars.space[8]),
  boxSizing: 'border-box',
  width: '100%',
  minHeight: vars.size.target,
  padding: `0 ${vars.space[16]}`,
  border: 'none',
  background: 'none',
  font: 'inherit',
  ...text.body,
  textAlign: 'start',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  selectors: {
    '&:hover': { background: vars.color.surfaceSubtle, textDecoration: 'underline' },
    // The DADS focus for a row that touches its container: yellow, the black outline inside.
    '&:focus-visible': {
      outline: `4px solid ${vars.color.focusOutline}`,
      outlineOffset: -4,
      background: vars.color.focusRing,
    },
  },
  '@media': { [forcedColors]: { selectors: { '&:focus-visible': { outlineColor: 'Highlight' } } } },
});

export const item = styleVariants({
  normal: [itemBase, { color: vars.color.text }],
  /** An action that cannot be taken back. The word says so as well; the colour only adds to it. */
  danger: [itemBase, { color: vars.color.error }],
});
export const itemLabel = style({ flex: 1, minWidth: 0, overflowWrap: 'anywhere' });
