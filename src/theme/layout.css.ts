import { createVar } from '@vanilla-extract/css';

/**
 * How far from the top of the window a sticky element must stop, because something fixed is above
 * it. `AppShell` sets it to the height of its header; without a shell it is 0.
 */
export const stickyTop = createVar();

/**
 * The room `AppShell` leaves around the page, at the top, at the sides and at the bottom. A part that
 * must reach the edge of the window (the side panel) takes it back. Without a shell they are 0.
 */
export const pageTop = createVar();
export const pageSide = createVar();
export const pageBottom = createVar();
