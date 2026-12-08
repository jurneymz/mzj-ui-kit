import { createVar, fallbackVar, globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { listReset, row } from '@/theme/common.css';
import { focus, reducedMotion } from '@/theme/focus.css';
import { proportion } from '@/theme/layout.css';
import { vars } from '@/theme/tokens.css';

/**
 * The DADS card (card examples 2 and 3): a white box with a 1px gray-420 line and 16px corners,
 * no shadow.
 *
 * A card is built from the golden ratio:
 * - upright: a golden rectangle for the picture, on one of at least the same size for the words;
 * - lying: the picture beside the words, the width divided 38.2% to 61.8%, both the same height.
 * All of it is CSS. The text sizes follow the width of the card (`clamp`), the title shows up to
 * two lines and the description up to three (`line-clamp`), and the cards of a row are as tall
 * as the tallest of them (the grid). Only the tags are counted by a script, for their "+2".
 */
const PAD = vars.space[24];
const LINE = `1px solid ${vars.color.divider}`;

/** The golden ratio, as everywhere in the frame of a screen (see `proportion`). */
const GOLDEN = '1.618 / 1';
/** A lying card narrower than this stands up: the picture would be too small beside the words. */
const LYING_FROM = '20em';
const ROOM_TO_LIE = `(min-width: ${LYING_FROM})`;
/** The width a lying card is given in a grid when there is room: two to a row from twice this. */
const LYING_COLUMN = '30em';
/**
 * A lying card narrower than its column (a phone): it stays lying, so a list of them stays short,
 * with less space around the words.
 */
const TIGHT = `(min-width: ${LYING_FROM}) and (max-width: ${LYING_COLUMN})`;

/** The space around the words: less in a tight card. */
const pad = createVar();
const padTop = createVar();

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
  // The grid makes the cards of a row equally tall; what is inside fills that height.
  display: 'grid',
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
      outline: `4px solid ${focus.outline}`,
      outlineOffset: 2,
      boxShadow: `0 0 0 2px ${focus.ring}`,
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
          vars: { [pad]: vars.space[16], [padTop]: vars.space[12] },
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
        // As tall as the words beside it, and never lower than its golden shape
        // (38.2% of the card's width, divided by 1.618). The picture fills it.
        [`${layout.horizontal} > &`]: {
          position: 'relative',
          flex: '0 0 38.2%',
          aspectRatio: 'auto',
          minHeight: '23.6cqi',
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
  // At least a golden rectangle. Words that need more make it taller, and so does a taller
  // card beside it in the row.
  flex: '1 0 auto',
  // As a least height from the width of the card (61.8cqi is its width divided by 1.618), not as
  // `aspect-ratio`: Safari kept that shape after a change even when the words needed more.
  minHeight: '61.8cqi',
  minWidth: 0,
  '@container': {
    [ROOM_TO_LIE]: {
      selectors: {
        [`${layout.horizontal} > &`]: {
          flex: 1,
          // As tall as the picture beside it (which keeps its golden shape), or as tall as the
          // words need: then the picture is cropped a little taller.
          minHeight: 'auto',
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
// Lying, the picture fills the box beside the words, however tall the words make it.
globalStyle(`${layout.horizontal} > ${thumbnail} > *`, {
  '@container': { [ROOM_TO_LIE]: { position: 'absolute', inset: 0 } },
});

/**
 * The link of the title covers the whole card. The other words lie on top of that cover, so they
 * are seen as what they are (text on the card), and let a press through to the link under them.
 */
const aboveTheLink = { position: 'relative', zIndex: 1, pointerEvents: 'none' } as const;

/** A box that shows a set number of lines and ends the last one in an ellipsis. */
function lines(count: number) {
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: count,
    overflow: 'hidden',
  } as const;
}

/**
 * Text sizes that follow the width of the card (`cqi` is 1% of it): smaller in a narrow card,
 * larger in a wide one, and never outside the two ends. In em of the card's 16px.
 * - title: 17px in a card 18em wide, 20px from 28em;
 * - description: 14px (the smallest size DADS allows) up to 18em, 16px from 28em.
 */
const TITLE_SIZE = 'clamp(1.0625em, 0.725em + 1.875cqi, 1.25em)';
const DESCRIPTION_SIZE = 'clamp(0.875em, 0.65em + 1.25cqi, 1em)';

/**
 * The title and the description together, above the tags. The description starts right under
 * the title; what is left of the height is empty space above the tags.
 */
export const text = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[8],
  flex: 1,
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
/** Up to two lines. */
export const titleText = style([
  underlineRoom,
  { ...lines(2), fontSize: TITLE_SIZE, lineHeight: 1.5 },
]);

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

/** Up to three lines; two in a lying card. */
export const description = style({
  ...aboveTheLink,
  ...lines(3),
  flex: 'none',
  margin: 0,
  fontSize: DESCRIPTION_SIZE,
  lineHeight: 1.6,
  // Lying, the words have less width beside the picture: two lines keep the card low.
  '@container': {
    [ROOM_TO_LIE]: { selectors: { [`${layout.horizontal} &`]: lines(2) } },
  },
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
