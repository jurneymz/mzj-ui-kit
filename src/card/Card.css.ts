import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { listReset, row } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/**
 * The DADS card (card example 3): a white box with a 1px gray-420 line and 16px corners, no shadow.
 *
 * Every card is the same height, whatever it says. The title and the description each have a box
 * of a set height. A text that does not fit is set smaller first (down to 14px, the smallest size
 * DADS allows); if it still does not fit, it ends in an ellipsis. The tags keep to one line.
 */
const PAD = vars.space[24];

/** As many columns as fit, each at least 18em wide; one column on a narrow screen. */
export const grid = style({
  ...listReset,
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 18em), 1fr))',
  gap: vars.space[24],
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

export const card = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  border: `1px solid ${vars.color.divider}`,
  borderRadius: vars.radius[16],
  background: vars.color.surface,
  // The sizes of the boxes below are in em of this size, not of the text inside them.
  fontSize: vars.fontSize[16],
  overflow: 'hidden',
  overflowWrap: 'anywhere',
  selectors: {
    // The whole card is the link, so the whole card shows the focus (the DADS focus indicator).
    '&:has(a:focus-visible)': {
      outline: `4px solid ${vars.color.focusOutline}`,
      outlineOffset: 2,
      boxShadow: `0 0 0 2px ${vars.color.focusRing}`,
    },
  },
});

/** 3:2, whatever the picture: it is cropped to fill, so every thumbnail is the same size. */
export const thumbnail = style({
  aspectRatio: '3 / 2',
  borderBottom: `1px solid ${vars.color.divider}`,
  background: vars.color.surfaceSubtle,
  overflow: 'hidden',
});
globalStyle(`${thumbnail} > :where(img, svg, video)`, {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

/** A box that shows a set number of lines and ends the last one in an ellipsis. */
function lines(count: number, fontSize: string, lineHeight: number) {
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: count,
    overflow: 'hidden',
    fontSize,
    lineHeight,
  } as const;
}

/** The room of the title: two lines of 20px. */
export const title = style({
  height: '3.75em', // 2 lines x 20px x 1.5
  margin: `${vars.space[16]} ${PAD} 0`,
  fontSize: 'inherit',
  fontWeight: vars.fontWeight.bold,
  color: vars.color.textStrong,
});
/** Step 0: two lines of 20px. Step 1: three lines of 16px, in the same room. */
export const titleText = styleVariants({
  0: [lines(2, '1.25em', 1.5)],
  1: [lines(3, '1em', 1.25)],
});

/**
 * The title as a link. Its `::after` covers the card, so pressing anywhere on the card follows it,
 * while screen readers hear one link with the title as its name.
 */
export const link = style({
  color: 'inherit',
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  // The card shows the focus for it (see `card`): a ring here would be cut by the box of the title.
  outline: 'none',
  '::after': { content: '""', position: 'absolute', inset: 0 },
  selectors: { [`${card}:hover &`]: { textDecorationThickness: 3 } },
});

/** The room of the description: three lines of 16px. */
export const description = style({
  height: '5.1em', // 3 lines x 16px x 1.7
  margin: `${vars.space[8]} ${PAD} 0`,
  color: vars.color.text,
});
/** Step 0: three lines of 16px. Step 1: four lines of 14px, in the same room. */
export const descriptionText = styleVariants({
  0: [lines(3, '1em', 1.7), { margin: 0 }],
  1: [lines(4, '0.875em', 1.45), { margin: 0 }],
});

/**
 * One line of tags at the bottom. `CardTags` shows as many as fit and counts the rest; the set
 * height holds the line while it works that out.
 */
export const tags = style({
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  height: '1.75em',
  margin: `${vars.space[16]} ${PAD} ${PAD}`,
  overflow: 'hidden',
});
