import { fallbackVar, globalStyle, style } from '@vanilla-extract/css';
import { row } from '../theme/common.css';
import { narrowScreen } from '../theme/focus.css';
import { pageBottom, pageSide, stickyBottom } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

/** The room `AppShell` leaves around the page. The bar takes it back, to reach the edges. */
const insetSide = fallbackVar(pageSide, '0px');
const insetBottom = fallbackVar(pageBottom, '0px');

/**
 * Stays at the bottom of the window while the page scrolls under it, from edge to edge. White,
 * with a line above: the line, not a shadow, sets it apart from the page.
 */
export const root = style({
  position: 'sticky',
  bottom: 0,
  zIndex: 10,
  ...row(vars.space[24]),
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  // Room above it, so the last thing on the page does not touch its line.
  margin: `${vars.space[24]} calc(${insetSide} * -1) calc(${insetBottom} * -1)`,
  padding: `${vars.space[16]} ${fallbackVar(pageSide, vars.space[24])}`,
  borderTop: `1px solid ${vars.color.divider}`,
  background: vars.color.surface,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
/** How tall the bar is on one line: a button, the space above and under it, and the line. */
const BAR_HEIGHT = `calc(${vars.size.control.md} + ${vars.space[16]} * 2 + 1px)`;

// What shares a parent with the bar ends above it: a side panel as tall as the window is not
// cut off behind the bar.
globalStyle(`:has(> ${root})`, { vars: { [stickyBottom]: BAR_HEIGHT } });

// The page behind the bar: something that is jumped to, or takes the focus, stops above the
// bar, not under it. On a narrow screen the bar can be two lines tall.
globalStyle(`html:has(${root})`, {
  scrollPaddingBottom: `calc(${BAR_HEIGHT} + ${vars.space[16]})`,
  '@media': { [narrowScreen]: { scrollPaddingBottom: `calc(${BAR_HEIGHT} * 2)` } },
});

/** Where things stand, at the left: it takes the room the button leaves, and wraps above it when there is none. */
export const status = style({ flex: '1 1 16em', minWidth: 0 });
export const action = style({ ...row(vars.space[8]), flex: 'none', flexWrap: 'wrap' });
