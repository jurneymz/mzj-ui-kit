import { style } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const wrap = style({ position: 'relative', minWidth: 0 });

// Same width as the input, 8px under it: clear of the 4px focus outline and its 2px gap.
export const list = style({
  position: 'absolute',
  zIndex: 10,
  top: `calc(100% + ${vars.space[8]})`,
  left: 0,
  right: 0,
  boxSizing: 'border-box',
  // Five 44px rows plus the padding and border. More than five scroll inside the list.
  maxHeight: 5 * 44 + 8 + 2,
  overflowY: 'auto',
  margin: 0,
  padding: `${vars.space[4]} 0`,
  listStyle: 'none',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  boxShadow: vars.elevation[4],
  fontFamily: vars.font.sans,
  fontSize: vars.fontSize[16],
  lineHeight: vars.lineHeight.base,
  color: vars.color.text,
});

export const option = style({
  display: 'flex',
  alignItems: 'center',
  minHeight: 44,
  padding: `0 ${vars.space[16]}`,
  // Room for the bar that marks the active option, so the text does not shift.
  borderLeft: '4px solid transparent',
  overflowWrap: 'anywhere',
  cursor: 'pointer',
  selectors: {
    '&:hover': { background: vars.color.surfaceHover },
    // Active = the one Enter will pick. Marked by a bar and bold text as well as colour.
    '&[aria-selected="true"]': {
      borderLeftColor: vars.color.key,
      background: vars.color.keySubtle,
      fontWeight: vars.fontWeight.bold,
    },
  },
  '@media': {
    [forcedColors]: {
      selectors: {
        '&[aria-selected="true"]': {
          forcedColorAdjust: 'none',
          borderLeftColor: 'Highlight',
          background: 'Highlight',
          color: 'HighlightText',
        },
      },
    },
  },
});

// The part the user typed stays regular weight; the part being offered stands out.
export const typed = style({
  color: vars.color.textSecondary,
  // On the active row the whole address takes the row's colour, so it stays readable on the highlight.
  selectors: { [`${option}[aria-selected="true"] &`]: { color: 'inherit' } },
});
