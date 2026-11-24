import { style, styleVariants } from '@vanilla-extract/css';
import { centered, row } from '../theme/common.css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** Sizes and states follow the DADS React example (Calendar.stories.tsx). */

/**
 * One cell of the grid: 48px as in DADS, shrinking with the window on a phone so that seven of them
 * fit a 320px screen. The round day button inside is always 8px smaller.
 */
const CELL = 'clamp(2.25rem, 12vw, 3rem)';
const DAY = `calc(${CELL} - 8px)`;
export const root = style({
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: 'max-content',
  maxWidth: '100%',
  background: vars.color.surface,
  fontFamily: vars.font.sans,
  fontSize: vars.fontSize[16],
  color: vars.color.text,
});

export const header = style({
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  justifyContent: 'center',
  padding: vars.space[16],
});
export const months = style({ display: 'flex', alignItems: 'center' });
export const month = style({ width: 56, margin: 0, textAlign: 'center' });

/** Previous / next month: a 44px outlined square. The border thickens on hover. */
export const monthButton = style({
  ...centered,
  boxSizing: 'border-box',
  width: vars.size.target,
  height: vars.size.target,
  padding: 0,
  border: `1px solid ${vars.color.keyText}`,
  borderRadius: vars.radius[6],
  background: vars.color.surface,
  color: vars.color.keyText,
  cursor: 'pointer',
  ...focusRing,
  ':hover': { borderWidth: 3 },
});

export const grid = style({
  margin: `0 ${vars.space[12]} ${vars.space[8]}`,
  borderCollapse: 'collapse',
});
export const weekday = style({
  width: 48,
  height: 48,
  padding: 0,
  fontWeight: vars.fontWeight.bold,
});

/**
 * A cell of the grid. In a range, the band that joins the two ends is drawn here, behind the round
 * day buttons: the whole cell between the ends, and the inner half of the cell at each end.
 */
const band = vars.color.keySubtleActive;
const cellBase = style({ width: CELL, height: CELL, padding: 0 });
export const cell = styleVariants({
  none: [cellBase],
  selected: [cellBase],
  between: [cellBase, { background: band }],
  start: [cellBase, { background: `linear-gradient(to right, transparent 50%, ${band} 50%)` }],
  end: [cellBase, { background: `linear-gradient(to left, transparent 50%, ${band} 50%)` }],
});

const dayBase = style({
  ...centered,
  boxSizing: 'border-box',
  width: DAY,
  height: DAY,
  margin: vars.space[4],
  padding: 0,
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius.full,
  background: 'none',
  font: 'inherit',
  color: 'inherit',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  selectors: {
    '&:focus-visible': { background: vars.color.focusRing, color: vars.color.text },
    '&:disabled': { color: vars.color.disabledOnSurface, cursor: 'default' },
  },
});

export const day = styleVariants({
  plain: [
    dayBase,
    {
      selectors: {
        '&:hover:enabled': { background: vars.color.surfaceHover, textDecoration: 'underline' },
        // On the band of a range the hover fill would hide the band, so only the underline shows.
        [`${cell.between} &:hover:enabled`]: { background: 'none' },
      },
    },
  ],
  /** A chosen day: one day, or either end of a range. */
  chosen: [
    dayBase,
    {
      background: vars.color.key,
      color: vars.color.textOnFill,
      '@media': {
        [forcedColors]: {
          forcedColorAdjust: 'none',
          background: 'Highlight',
          color: 'HighlightText',
        },
      },
    },
  ],
});

export const footer = style({
  display: 'flex',
  alignSelf: 'stretch',
  justifyContent: 'space-between',
  gap: vars.space[16],
  padding: vars.space[16],
});
