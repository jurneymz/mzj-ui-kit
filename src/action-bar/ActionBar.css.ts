import { fallbackVar, style } from '@vanilla-extract/css';
import { row } from '../theme/common.css';
import { pageBottom, pageSide } from '../theme/layout.css';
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
/** Where things stand, at the left: it takes the room the button leaves, and wraps above it when there is none. */
export const status = style({ flex: '1 1 16em', minWidth: 0 });
export const action = style({ ...row(vars.space[8]), flex: 'none', flexWrap: 'wrap' });
