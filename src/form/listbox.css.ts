import { style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { enter } from '../theme/motion.css';

/**
 * The list that opens under an input, shared by `EmailInput` and `Combobox`.
 * The wrapper around the input and the list needs `position: relative`.
 */

// Same width as the input, 8px under it: clear of the 4px focus outline and its 2px gap.
export const list = style([
  enter.drop,
  {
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
    ...text.body,
    color: vars.color.text,
  },
]);

export const option = style({
  display: 'flex',
  alignItems: 'center',
  minHeight: vars.size.target,
  padding: `0 ${vars.space[16]}`,
  overflowWrap: 'anywhere',
  cursor: 'pointer',
  selectors: {
    // Active = the one Enter will pick, by keyboard or by pointing at it. A solid fill with white text,
    // so it is told apart by lightness (well over 3:1 against the white rows), not by hue alone.
    '&[aria-selected="true"]': {
      background: vars.color.key,
      color: vars.color.textOnFill,
    },
  },
  '@media': {
    [forcedColors]: {
      selectors: {
        '&[aria-selected="true"]': {
          forcedColorAdjust: 'none',
          background: 'Highlight',
          color: 'HighlightText',
        },
      },
    },
  },
});

/** In place of the rows when nothing matches. */
export const empty = style({
  display: 'flex',
  alignItems: 'center',
  minHeight: vars.size.target,
  padding: `0 ${vars.space[16]}`,
  color: vars.color.textSecondary,
});
