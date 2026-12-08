import { createVar } from '@vanilla-extract/css';

/**
 * How far from the top of the window a sticky element must stop, because something fixed is above
 * it. `AppShell` sets it to the height of its header; without a shell it is 0.
 */
export const stickyTop = createVar();

/**
 * The same at the bottom: how much of the window a bar that stays there takes (`ActionBar`).
 * Something that fills the height of the window (the side panel) ends above it. Without a bar: 0.
 */
export const stickyBottom = createVar();

/**
 * The room `AppShell` leaves around the page, at the top, at the sides and at the bottom. A part that
 * must reach the edge of the window (the side panel) takes it back. Without a shell they are 0.
 */
export const pageTop = createVar();
export const pageSide = createVar();
export const pageBottom = createVar();

/**
 * The proportions of a screen. Every step is the one before it times the golden ratio (1.618),
 * rounded to the DADS 8px grid, so the parts of a screen look as if they belong together:
 *
 *   inset of the frame  24px                    header band, rows of the sidebar
 *   inset of the page   40px   = 24 x 1.618     around the content
 *   sidebar             288px  (18em)           the width of the DADS drawer
 *   narrow column       472px  (29.5em) = 760 / 1.618: a dialog, a toast, a bubble, a short form
 *   reading column      760px  (47.5em) = 288 x 1.618 x 1.618: a conversation, an article
 *   wide page           1232px (77em)   = 760 x 1.618: a table, a dashboard
 *
 * Beside each other, two columns share the row 61.8% to 38.2% (content to side panel).
 *
 * Widths are in em, so they grow with the text size the person has chosen.
 */
export const proportion = {
  frameInset: '24px',
  pageInset: '40px',
  sidebar: '18em',
  narrow: '29.5em',
  column: '47.5em',
  wide: '77em',
} as const;
