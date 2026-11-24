import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, row } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/**
 * The DADS menu list, "box" type: flat rows as wide as their container.
 * Sizes and colours follow the DADS React example (MenuList.tsx):
 * 44px rows, 16px text at 1.3 line height, the current row in key 100 with key 1000 bold text.
 */
export const root = style({ ...listReset, fontFamily: vars.font.sans });

const base = style({
  ...row(vars.space[8]),
  boxSizing: 'border-box',
  minHeight: vars.size.target,
  padding: `10px ${vars.space[16]}`,
  fontSize: vars.fontSize[16],
  lineHeight: vars.lineHeight.tight,
  textDecoration: 'none',
  textUnderlineOffset: 3,
  selectors: {
    // DADS focus for a row that touches its container: yellow fill, the black outline drawn inside.
    '&:focus-visible': {
      position: 'relative',
      outline: `4px solid ${vars.color.focusOutline}`,
      outlineOffset: -4,
      background: vars.color.focusRing,
      boxShadow: `inset 0 0 0 6px ${vars.color.focusRing}`,
    },
  },
});

export const item = styleVariants({
  other: [
    base,
    {
      color: vars.color.text,
      // One step darker than DADS gray 50, because the sidebar panel itself is gray 50.
      ':hover': { background: vars.color.track, textDecoration: 'underline' },
    },
  ],
  // Fill, colour and weight together, so the current page never depends on colour alone.
  current: [
    base,
    {
      background: vars.color.keySubtleActive, // key 100
      color: vars.color.keyActive, // key 1000
      fontWeight: vars.fontWeight.bold,
      ':hover': {
        background: vars.color.keySubtle, // key 50
        color: vars.color.keyHover, // key 900
        textDecoration: 'underline',
      },
    },
  ],
});
export const label = style({ flex: 1, minWidth: 0, overflowWrap: 'anywhere' });
