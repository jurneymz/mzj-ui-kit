import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { focusRing, narrowScreen, reduceMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

const HEADER_HEIGHT = '64px';
const SIDEBAR_WIDTH = '240px';

export const root = style({
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  minHeight: '100dvh',
  background: vars.color.background,
  fontFamily: vars.font.sans,
  color: vars.color.text,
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

export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 20,
  ...row(vars.space[8]),
  boxSizing: 'border-box',
  minHeight: HEADER_HEIGHT,
  padding: `0 ${vars.space[24]}`,
  borderBottom: `1px solid ${vars.color.borderSubtle}`,
  background: vars.color.surface,
  '@media': { [narrowScreen]: { padding: `0 ${vars.space[8]}` } },
});
/** Only on a narrow screen, where the sidebar is hidden. */
export const menuButton = style({
  display: 'none',
  '@media': { [narrowScreen]: { display: 'inline-flex' } },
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
  height: `calc(100dvh - ${HEADER_HEIGHT})`,
  padding: `${vars.space[16]} ${vars.space[8]}`,
  borderRight: `1px solid ${vars.color.borderSubtle}`,
  overflowY: 'auto',
  '@media': { [narrowScreen]: { display: 'none' } },
});

export const main = style({
  minWidth: 0,
  padding: vars.space[24],
  // Focused by the skip link only, to move reading here. It is not a control, so no ring.
  outline: 'none',
  '@media': { [narrowScreen]: { padding: vars.space[16] } },
});

const slideIn = keyframes({ from: { transform: 'translateX(-100%)' }, to: { transform: 'none' } });
const fadeIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

export const drawer = style({
  position: 'fixed',
  inset: '0 auto 0 0',
  boxSizing: 'border-box',
  width: 'min(320px, 85vw)',
  height: '100dvh',
  maxHeight: 'none',
  margin: 0,
  padding: 0,
  border: 'none',
  borderRight: '1px solid transparent', // becomes a visible edge in forced-colour modes
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: vars.elevation[8],
  overflowY: 'auto',
  selectors: {
    '&[open]': { animation: `${slideIn} 200ms ease-out both`, ...reduceMotion },
    '&::backdrop': { background: vars.color.overlay, animation: `${fadeIn} 200ms ease-out both` },
  },
});
export const drawerBody = style({ padding: vars.space[8] });
export const drawerClose = style({ marginBottom: vars.space[8] });
