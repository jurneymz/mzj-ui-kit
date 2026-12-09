import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { row, text } from '@/theme/common.css';
import { focusRing, narrowScreen } from '@/theme/focus.css';
import { pageBottom, pageSide, pageTop, proportion, stickyTop } from '@/theme/layout.css';
import { vars } from '@/theme/tokens.css';
import { enterAnimation, entering } from '@/theme/motion.css';

const HEADER_HEIGHT = '56px';
/**
 * Sidebar width: a share of the window, between a minimum and a maximum.
 * The limits are in em, so they grow with the text when someone enlarges it.
 */
// The DADS drawer width on a wide window, narrower on a small one, never under 14em.
const SIDEBAR_WIDTH = `clamp(14em, 24vw, ${proportion.sidebar})`;
const HOVER_ON_BAND = 'rgba(0, 0, 0, 0.2)';
const PRESSED_ON_BAND = 'rgba(0, 0, 0, 0.35)';

export const root = style({
  // Anything inside that sticks to the top (a side panel) stops under the header band.
  vars: { [stickyTop]: HEADER_HEIGHT },
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  minHeight: '100dvh',
  background: vars.color.background,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

// The shell is the frame of the window: the band reaches its edges, whatever margin the browser
// gives a page.
globalStyle(`body:has(${root})`, { margin: 0 });

// A link to a place in the page (a source, a finding) stops under the header band, with a
// little room, not behind it.
globalStyle(`html:has(${root})`, {
  scrollPaddingTop: `calc(${HEADER_HEIGHT} + ${vars.space[16]})`,
});

/** Off screen until it is focused with Tab; then it sits at the top left, above the header. */
export const skip = style({
  position: 'absolute',
  top: vars.space[8],
  left: vars.space[8],
  zIndex: 30,
  padding: `${vars.space[8]} ${vars.space[16]}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  ...text.label,
  color: vars.color.keyText,
  transform: 'translateY(-200%)',
  ...focusRing,
  selectors: { '&:focus': { transform: 'none' } },
});

/**
 * A band in the key colour with white text, so the screen has one clear top edge instead of a
 * thin line. DADS leaves the header background open; the layout inside it is the DADS slim pattern.
 *
 * Inside the band the theme is repainted for a dark background, so a `variant="text"` Button, a
 * ghost IconButton and the menu button come out white without any extra props.
 */
export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 20,
  ...row(vars.space[8]),
  boxSizing: 'border-box',
  minHeight: HEADER_HEIGHT,
  padding: `0 ${vars.space[24]}`,
  borderBottom: '1px solid transparent', // becomes a visible edge in forced-colour modes
  background: vars.color.key,
  color: vars.color.textOnFill,
  vars: {
    [vars.color.text]: vars.color.textOnFill,
    [vars.color.textStrong]: vars.color.textOnFill,
    [vars.color.keyText]: vars.color.textOnFill,
    [vars.color.border]: vars.color.textOnFill,
    // Text stays white while hovered and pressed.
    [vars.color.keyHover]: vars.color.textOnFill,
    [vars.color.keyActive]: vars.color.textOnFill,
    // Hover and pressed fills: the band darkened, which works for any key colour.
    [vars.color.keySubtle]: HOVER_ON_BAND,
    [vars.color.keySubtleActive]: PRESSED_ON_BAND,
    [vars.color.surfaceHover]: HOVER_ON_BAND,
    [vars.color.track]: PRESSED_ON_BAND,
  },
  '@media': { [narrowScreen]: { padding: `0 ${vars.space[8]} 0 ${vars.space[16]}` } },
});
/** Only on a narrow screen, where the sidebar is hidden. */
export const menuSlot = style({
  display: 'none',
  '@media': { [narrowScreen]: { display: 'flex' } },
});
export const title = style({
  flex: 1,
  minWidth: 0,
  ...text.title,
  color: vars.color.textStrong,
  overflowWrap: 'anywhere',
});
export const actions = style({ ...row(vars.space[8]), flex: 'none' });

const bodyBase = style({ display: 'grid', minWidth: 0 });
export const body = styleVariants({
  plain: [bodyBase, { gridTemplateColumns: 'minmax(0, 1fr)' }],
  withNav: [
    bodyBase,
    {
      gridTemplateColumns: `${SIDEBAR_WIDTH} minmax(0, 1fr)`,
      '@media': { [narrowScreen]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
    },
  ],
});

/** Stays in view while the page scrolls. Hidden on a narrow screen: the drawer takes over. */
export const sidebar = style({
  position: 'sticky',
  top: HEADER_HEIGHT,
  alignSelf: 'start',
  boxSizing: 'border-box',
  // The menu inside sizes its text from the width of this panel (see NavList.css.ts).
  containerType: 'inline-size',
  height: `calc(100dvh - ${HEADER_HEIGHT})`,
  // The same 24px above the first row as at its left.
  padding: `${proportion.frameInset} 0`,
  // A grey panel, not a line, separates the navigation from the page.
  background: vars.color.surfaceSubtle,
  overflowY: 'auto',
  '@media': { [narrowScreen]: { display: 'none' } },
});

export const main = style({
  minWidth: 0,
  vars: {
    [pageTop]: proportion.pageInset,
    [pageSide]: proportion.pageInset,
    [pageBottom]: proportion.pageInset,
  },
  padding: `${pageTop} ${pageSide} ${pageBottom}`,
  // Focused by the skip link only, to move reading here. It is not a control, so no ring.
  outline: 'none',
  '@media': {
    [narrowScreen]: {
      vars: { [pageTop]: vars.space[24], [pageSide]: vars.space[16], [pageBottom]: vars.space[24] },
    },
  },
});

/** The DADS right drawer: 288px wide, white, over a dimmed page. */
export const drawer = style({
  position: 'fixed',
  inset: '0 0 0 auto',
  boxSizing: 'border-box',
  width: 'min(288px, 100vw)',
  height: '100dvh',
  maxHeight: 'none',
  margin: 0,
  padding: 0,
  border: 'none',
  borderLeft: '1px solid transparent', // becomes a visible edge in forced-colour modes
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: vars.elevation[8],
  overflowY: 'auto',
  selectors: {
    '&[open]': entering.fromEdge,
    '&::backdrop': {
      background: vars.color.overlay,
      animation: enterAnimation.fade,
    },
  },
});
export const drawerTop = style({
  display: 'flex',
  justifyContent: 'flex-end',
  padding: vars.space[16],
});
