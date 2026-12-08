import { fallbackVar, globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { narrowScreen, reducedMotion } from '../theme/focus.css';
import {
  pageBottom,
  pageSide,
  pageTop,
  proportion,
  stickyBottom,
  stickyTop,
} from '../theme/layout.css';
import { vars } from '../theme/tokens.css';
import { enterAnimation, leaveAnimation } from '../theme/motion.css';

/** Panel width: the smaller part of the golden section of the row (38.2%), between a minimum and a maximum that follow the text size. */
const PANEL_WIDTH = `clamp(${proportion.sidebar}, 38.2%, ${proportion.narrow})`;
const top = fallbackVar(stickyTop, '0px');
const insetTop = fallbackVar(pageTop, '0px');
const paddingTop = fallbackVar(pageTop, vars.space[24]);
const insetSide = fallbackVar(pageSide, '0px');
const insetBottom = fallbackVar(pageBottom, '0px');
const bottom = fallbackVar(stickyBottom, '0px');
/** The title sits in a row as tall as the close button; this lifts it level with the page title. */
const TITLE_LIFT = '6px';
/** The title row of the panel, which stays at its top: the space above it, then a row as tall as the close button. */
const HEAD_HEIGHT = `calc(${paddingTop} - ${TITLE_LIFT} + ${vars.size.target} + ${vars.space[8]})`;

const layoutBase = style({ display: 'grid', alignItems: 'start', gap: vars.space[40] });
export const layout = styleVariants({
  single: [layoutBase, { gridTemplateColumns: 'minmax(0, 1fr)' }],
  split: [
    layoutBase,
    {
      gridTemplateColumns: `minmax(0, 1fr) ${PANEL_WIDTH}`,
      '@media': { [narrowScreen]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
    },
  ],
});
export const content = style({ minWidth: 0 });

/**
 * A grey column that reaches the top, the right and the bottom of the window, the mirror of the
 * menu at the left of `AppShell`: part of the frame of the screen, not a card and not a line drawn
 * in the page. It stays in view while the content scrolls, and scrolls by itself when it is long.
 */
export const panel = style({
  position: 'sticky',
  top,
  boxSizing: 'border-box',
  // From under the header to the bottom of the window, or to a bar that stays there.
  height: `calc(100dvh - ${top} - ${bottom})`,
  minWidth: 0,
  margin: `calc(-1 * ${insetTop}) calc(-1 * ${insetSide}) calc(-1 * ${insetBottom}) 0`,
  // The space above the title belongs to the title row (`header`), which stays at the top.
  padding: `0 ${vars.space[24]} ${vars.space[24]}`,
  // What is jumped to inside the panel stops under that row, not behind it.
  scrollPaddingTop: HEAD_HEIGHT,
  background: vars.color.surfaceSubtle,
  overflowY: 'auto',
  fontFamily: vars.font.sans,
  color: vars.color.text,
  '@media': {
    // Under the content, from one edge of the screen to the other, as tall as what it holds.
    [narrowScreen]: {
      position: 'static',
      height: 'auto',
      marginLeft: `calc(-1 * ${insetSide})`,
      padding: `${vars.space[16]} ${insetSide} ${vars.space[24]}`,
      overflowY: 'visible',
      scrollPaddingTop: 0,
    },
  },
});

/**
 * On the layout once the app has opened the panel: it comes in from the right. A panel that is
 * open when the page opens is simply there.
 */
export const opened = style({});
globalStyle(`${opened} > ${panel}`, {
  animation: enterAnimation.fromRight,
  '@media': { [reducedMotion]: { animation: 'none' } },
});

/** On the layout while the panel leaves. `SplitLayout` takes the panel out when this has ended. */
export const closing = style({});
globalStyle(`${closing} > ${panel}`, {
  animation: leaveAnimation.toRight,
  '@media': { [reducedMotion]: { animation: 'none' } },
});

/**
 * The title and the close button. They stay at the top of the panel while what is under them
 * scrolls, so it always says what the panel holds and can always be closed.
 */
export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 1,
  ...row(vars.space[8]),
  boxSizing: 'content-box',
  minHeight: vars.size.target,
  margin: `0 calc(-1 * ${vars.space[24]})`,
  padding: `calc(${paddingTop} - ${TITLE_LIFT}) ${vars.space[24]} ${vars.space[8]}`,
  background: vars.color.surfaceSubtle,
  '@media': { [narrowScreen]: { position: 'static', margin: 0, padding: 0 } },
});
export const title = style({
  flex: 1,
  minWidth: 0,
  margin: 0,
  ...text.title,
  color: vars.color.textStrong,
});
export const close = style({ flex: 'none' });
/** Under the title row. On a narrow screen the row has no space of its own under it. */
export const body = style({ '@media': { [narrowScreen]: { paddingTop: vars.space[8] } } });
