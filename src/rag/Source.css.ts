import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, row, stack, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/**
 * Follows the DADS resource list, in its two styles: "list" (plain rows with a line under each) and
 * "frame" (a rounded frame around each). Sizes and the link colours are those of the DADS React
 * example (ResourceList.tsx).
 */
const listBase = style({ ...listReset, fontFamily: vars.font.sans, color: vars.color.text });
export const list = styleVariants({
  /** Rows with a line under each: inside an answer, in a side panel. */
  list: [listBase],
  /**
   * Framed cards side by side, as many as fit: a page of results. The DADS "frame" style.
   * A card is at least 18em wide; on a narrow screen there is one per row.
   */
  frame: [
    listBase,
    {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 18em), 1fr))',
      gap: vars.space[16],
    },
  ],
});

export const card = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[16],
  boxSizing: 'border-box',
  // Room for a name and two lines under it, even when a source has only a name: the rows of a
  // list keep a steady rhythm instead of one being much shorter than the others.
  minHeight: '6.5em',
  padding: `${vars.space[16]} ${vars.space[8]}`,
  borderBottom: `1px solid ${vars.color.divider}`,
  selectors: {
    [`${list.frame} > &`]: {
      padding: vars.space[16],
      border: `1px solid ${vars.color.divider}`,
      borderRadius: vars.radius[16],
      background: vars.color.surface,
    },
    // Jumped to from a citation mark, or marked `selected`: tinted, so it is clear which one was meant.
    '&:is(:target, [aria-current="true"])': { background: vars.color.keySubtle },
  },
});

/** The same number as the mark in the text. A plain bold figure, as in a list of references. */
export const index = style({
  flex: 'none',
  minWidth: '1.5em',
  ...text.label,
  fontVariantNumeric: 'tabular-nums',
});

export const contents = style({ ...stack(vars.space[4]), flex: 1, minWidth: 0 });

/** Name and score on one line. The score drops under the name when there is no room. */
export const header = style({ ...row(vars.space[16]), flexWrap: 'wrap', alignItems: 'baseline' });

// At least 8em wide: when there is less room, the score moves to the next line instead of
// squeezing the name into a column of single characters.
const titleBase = {
  flex: '1 1 8em',
  minWidth: 0,
  ...text.label,
  overflowWrap: 'anywhere',
} as const;
export const title = style({ ...titleBase, color: vars.color.textStrong });
/** The DADS link: underlined, one step darker than the key colour, thicker underline on hover. */
export const titleLink = style({
  ...titleBase,
  borderRadius: vars.radius[4],
  color: vars.color.keyHover,
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  ...focusRing,
  ':hover': {
    color: vars.color.keyText,
    textDecorationThickness: 3,
    textDecorationSkipInk: 'none',
  },
});

export const passage = style({ margin: 0, ...text.body, overflowWrap: 'anywhere' });
export const meta = style({ margin: 0, ...text.caption, color: vars.color.textSecondary });
