import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { listReset, row } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/**
 * The DADS card (card examples 2 and 3): a white box with a 1px gray-420 line and 16px corners,
 * no shadow.
 *
 * Every card is the same shape, whatever it says, built from the golden ratio:
 * - upright: a golden rectangle for the picture on one of the same size for the words;
 * - lying: the picture beside the words, the width divided 38.2% to 61.8%, both the same height.
 * The title and the description share the room the words have. A text that does not fit is set
 * smaller first (down to 14px, the smallest size DADS allows); if it still does not fit, it ends
 * in an ellipsis. The tags keep to one line.
 */
const PAD = vars.space[24];
const LINE = `1px solid ${vars.color.divider}`;

/** The golden ratio, as everywhere in the frame of a screen (see `proportion`). */
const GOLDEN = '1.618 / 1';
/** The words of a lying card: 61.8% of the width, as tall as the picture beside them. */
const GOLDEN_SQUARED = '2.618 / 1';
/** The least height of the words of a lying card. */
const LYING_AT_LEAST = '10em';
/** A lying card narrower than this stands up: the picture would be too small beside the words. */
const ROOM_TO_LIE = '(min-width: 30em)';

const gridBase = style({
  ...listReset,
  display: 'grid',
  gap: vars.space[24],
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const grid = styleVariants({
  /** As many columns as fit, each at least 18em wide; one column on a narrow screen. */
  vertical: [gridBase, { gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 18em), 1fr))' }],
  /** Wide cards: one column, or two when each has 36em. */
  horizontal: [
    gridBase,
    { gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 36em), 1fr))' },
  ],
});

export const card = style({
  position: 'relative',
  minWidth: 0,
  border: LINE,
  borderRadius: vars.radius[16],
  background: vars.color.surface,
  // The sizes of the boxes below are in em of this size, not of the text inside them.
  fontSize: vars.fontSize[16],
  overflow: 'hidden',
  overflowWrap: 'anywhere',
  // The layout inside asks how wide the card is (see `ROOM_TO_LIE`).
  containerType: 'inline-size',
  selectors: {
    // The whole card is the link, so the whole card shows the focus (the DADS focus indicator).
    '&:has(a:focus-visible)': {
      outline: `4px solid ${vars.color.focusOutline}`,
      outlineOffset: 2,
      boxShadow: `0 0 0 2px ${vars.color.focusRing}`,
    },
  },
});

const layoutBase = style({ display: 'flex', flexDirection: 'column' });
export const layout = styleVariants({
  vertical: [layoutBase],
  horizontal: [layoutBase, { '@container': { [ROOM_TO_LIE]: { flexDirection: 'row' } } }],
});

/**
 * A golden rectangle, whatever the picture: it is cropped to fill, so every thumbnail is the
 * same size. In a lying card it is at the left, with its line at the right.
 */
export const thumbnail = style({
  aspectRatio: GOLDEN,
  borderBottom: LINE,
  background: vars.color.surfaceSubtle,
  overflow: 'hidden',
  '@container': {
    [ROOM_TO_LIE]: {
      selectors: {
        [`${layout.horizontal} > &`]: {
          flex: '0 0 38.2%',
          borderBottom: 'none',
          borderRight: LINE,
        },
      },
    },
  },
});

/**
 * The room for the words. Upright: a second golden rectangle under the picture. Lying: the rest
 * of the width, as tall as the picture.
 */
export const body = style({
  display: 'flex',
  flexDirection: 'column',
  aspectRatio: GOLDEN,
  minWidth: 0,
  minHeight: 0,
  '@container': {
    [ROOM_TO_LIE]: {
      selectors: {
        [`${layout.horizontal} > &`]: {
          flex: 1,
          aspectRatio: GOLDEN_SQUARED,
          // Never lower than a title of two lines, a line of description and the tags need. On a
          // card too narrow to give that by its shape, the picture is cropped a little taller.
          minHeight: LYING_AT_LEAST,
        },
        // Lying without a picture: only as tall as the words need, not a share of the full width.
        [`${layout.horizontal} > &:only-child`]: { aspectRatio: 'auto' },
      },
    },
  },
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

/**
 * The room for the title and the description together: what the body has left above the tags.
 * The title takes what it needs, the description starts right under it and has the rest, so a
 * short title leaves no hole above the description.
 */
export const text = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[8],
  flex: 1,
  minHeight: 0,
  margin: `${vars.space[16]} ${PAD} 0`,
});

export const title = style({
  flex: 'none',
  margin: 0,
  fontSize: 'inherit',
  fontWeight: vars.fontWeight.bold,
  color: vars.color.textStrong,
});
/** Step 0: up to two lines of 20px. Step 1: up to two lines of 16px, which leaves a line more below. */
export const titleText = styleVariants({
  0: [lines(2, '1.25em', 1.5)],
  // 1.4, not tighter: the underline of the last line needs its room inside the box.
  1: [lines(2, '1em', 1.4)],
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

/** What the title leaves of the room. */
export const description = style({ flex: 1, minHeight: 0, overflow: 'hidden' });
/**
 * Step 0: 16px. Step 1: 14px. How many lines show is worked out from the room that is left
 * (`useFitLines`) and set on the element.
 */
const descriptionBase = style({
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  margin: 0,
});
export const descriptionText = styleVariants({
  0: [descriptionBase, { fontSize: '1em', lineHeight: 1.7 }],
  1: [descriptionBase, { fontSize: '0.875em', lineHeight: 1.45 }],
});

/**
 * One line of tags at the bottom. `CardTags` shows as many as fit and counts the rest; the set
 * height holds the line while it works that out.
 */
export const tags = style({
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  flex: 'none',
  height: '1.75em',
  margin: `${vars.space[16]} ${PAD} ${PAD}`,
  overflow: 'hidden',
});
