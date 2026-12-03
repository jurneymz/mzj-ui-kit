import { createVar, fallbackVar, globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { listReset, row } from '../theme/common.css';
import { reducedMotion } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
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
/**
 * The least height of the words of a lying card: a title of two lines at its larger size, one
 * line of description and the tags, with the space around them.
 */
const LYING_AT_LEAST = '11.25em';
/** A lying card narrower than this stands up: the picture would be too small beside the words. */
const LYING_FROM = '20em';
const ROOM_TO_LIE = `(min-width: ${LYING_FROM})`;
/** The width a lying card is given in a grid when there is room: two to a row from twice this. */
const LYING_COLUMN = '30em';
/**
 * A lying card narrower than its column (a phone): it stays lying, so a list of them stays short,
 * with less space around the words and a lower least height.
 */
const TIGHT = `(min-width: ${LYING_FROM}) and (max-width: ${LYING_COLUMN})`;
const TIGHT_AT_LEAST = '10.25em';

/** The space around the words, and the least height of a lying card: less in a tight card. */
const pad = createVar();
const padTop = createVar();
const least = createVar();

const CAN_HOVER = '(hover: hover)';
/** How far under itself the "+2" of the tags can be touched: about 28px of it and 8px each way are 44px. */
const TOUCH_REACH = vars.space[8];
/** The ground of a card while it is pressed. */
const pressed = { background: vars.color.track };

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
  /** Wide cards: as many columns as fit, each wide enough for its card to lie. */
  horizontal: [
    gridBase,
    { gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${LYING_COLUMN}), 1fr))` },
  ],
});
/**
 * A lying card alone in its row stops at the width of a column of text; it does not stretch into
 * a banner. (Two to a row are always narrower than this, so it only shows with one.)
 */
globalStyle(`${grid.horizontal} > li`, { maxWidth: proportion.column });

/** One card to a row, as wide as the grid, however wide that is: asked for with `columns={1}`. */
export const oneColumn = style({ gridTemplateColumns: '1fr' });
globalStyle(`${oneColumn} > li`, { maxWidth: 'none' });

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
  transition: `background-color ${vars.motion.change}`,
  '@media': {
    [reducedMotion]: { transition: 'none' },
    // A card that leads somewhere answers the pointer as a whole, the way a DADS resource list
    // row does: a dark line around it and a grey ground, and a darker ground while it is pressed.
    // Only where a pointer can rest on things: on a touch screen the look would stay after a tap.
    [CAN_HOVER]: {
      selectors: {
        '&:has(a):hover': {
          outline: `2px solid ${vars.color.textStrong}`,
          outlineOffset: -1,
          background: vars.color.surfaceHover,
        },
        // Again here, after the ground of a card pointed at, so that it wins.
        '&:has(a:active)': pressed,
      },
    },
  },
  selectors: {
    '&:has(a:active)': pressed,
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
  horizontal: [
    layoutBase,
    {
      '@container': {
        [ROOM_TO_LIE]: { flexDirection: 'row' },
        [TIGHT]: {
          vars: { [pad]: vars.space[16], [padTop]: vars.space[12], [least]: TIGHT_AT_LEAST },
        },
      },
    },
  ],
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
          minHeight: fallbackVar(least, LYING_AT_LEAST),
        },
        // Lying without a picture: a low row of one set height, not a share of the full width.
        [`${layout.horizontal} > &:only-child`]: {
          aspectRatio: 'auto',
          height: fallbackVar(least, LYING_AT_LEAST),
        },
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

/**
 * The link of the title covers the whole card. The other words lie on top of that cover, so they
 * are seen as what they are (text on the card), and let a press through to the link under them.
 */
const aboveTheLink = { position: 'relative', zIndex: 1, pointerEvents: 'none' } as const;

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
  margin: `${fallbackVar(padTop, vars.space[16])} ${fallbackVar(pad, PAD)} 0`,
});

export const title = style({
  flex: 'none',
  margin: 0,
  fontSize: 'inherit',
  fontWeight: vars.fontWeight.bold,
  color: vars.color.textStrong,
});
/**
 * The box of the title cuts what is outside it, and the thick underline of a pointed-at link
 * hangs a little under the last line: this much more box, taken back from the space below.
 */
const UNDERLINE_ROOM = '3px';
const underlineRoom = style({
  paddingBottom: UNDERLINE_ROOM,
  marginBottom: `calc(${UNDERLINE_ROOM} * -1)`,
});
/** Step 0: up to two lines of 20px. Step 1: up to two lines of 16px, which leaves a line more below. */
export const titleText = styleVariants({
  0: [underlineRoom, lines(2, '1.25em', 1.5)],
  1: [underlineRoom, lines(2, '1em', 1.4)],
});

/**
 * The title as a link. Its `::after` covers the card, so pressing anywhere on the card follows it,
 * while screen readers hear one link with the title as its name.
 */
export const link = style({
  // A block, so its box is the box of the title and never reaches past the lines that show.
  display: 'block',
  color: 'inherit',
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  // The card shows the focus for it (see `card`): a ring here would be cut by the box of the title.
  outline: 'none',
  '::after': { content: '""', position: 'absolute', inset: 0 },
  selectors: { [`${card}:hover &`]: { textDecorationThickness: 3, textDecorationSkipInk: 'none' } },
});

/** What the title leaves of the room. */
export const description = style({ flex: 1, minHeight: 0, overflow: 'hidden' });
/**
 * Step 0: 16px. Step 1: 14px. How many lines show is worked out from the room that is left
 * (`useFitLines`) and set on the element.
 */
const descriptionBase = style({
  ...aboveTheLink,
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
  ...aboveTheLink,
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  flex: 'none',
  height: '1.75em',
  margin: `${fallbackVar(padTop, vars.space[16])} ${fallbackVar(pad, PAD)} ${fallbackVar(pad, PAD)}`,
  // Cut below only (a tag that dropped to a second line while they are counted): the tooltip of
  // the "+2" opens above the line and must show. The cut is a little under the line, where the
  // "+2" can still be touched and a second line has not begun (the gap between lines is as much).
  clipPath: `inset(-100vh -100vw calc(${TOUCH_REACH} * -1) -100vw)`,
});

/** The "+2" at the end of the tags: it can be pointed at and pressed by itself, for its tooltip. */
export const moreTags = style({ pointerEvents: 'auto' });
globalStyle(`${moreTags} > button`, { position: 'relative', cursor: 'pointer' });
// A finger needs 44px: the "+2" is touched a little above and under what is seen of it.
globalStyle(`${moreTags} > button::after`, {
  content: '""',
  position: 'absolute',
  inset: '-100% 0',
  minWidth: '44px',
  height: '44px',
  margin: 'auto',
});
/**
 * It is the one tag that can be pressed, so it answers the pointer: the colours of its tooltip,
 * which opens right above it.
 */
globalStyle(`${moreTags} > button > span`, {
  transition: `background-color ${vars.motion.change}, color ${vars.motion.change}`,
});
globalStyle(`${moreTags}:is(:hover, :focus-within) > button > span`, {
  background: vars.color.textStrong,
  borderColor: vars.color.textStrong,
  color: vars.color.textOnFill,
});
