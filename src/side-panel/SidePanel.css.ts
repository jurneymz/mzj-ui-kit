import { fallbackVar, style, styleVariants } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { narrowScreen } from '../theme/focus.css';
import { stickyTop } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

/** Panel width: about a third of the row, between a minimum and a maximum that follow the text size. */
const PANEL_WIDTH = 'clamp(18em, 36%, 28em)';
const top = fallbackVar(stickyTop, '0px');

const layoutBase = style({ display: 'grid', alignItems: 'start', gap: vars.space[32] });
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
 * Flat, with a line at its left: a column of the page, not a card floating over it.
 * It stays in view while the content scrolls, and scrolls by itself when it is taller than the window.
 */
export const panel = style({
  position: 'sticky',
  top: `calc(${top} + ${vars.space[16]})`,
  boxSizing: 'border-box',
  maxHeight: `calc(100dvh - ${top} - ${vars.space[32]})`,
  minWidth: 0,
  paddingLeft: vars.space[24],
  borderLeft: `1px solid ${vars.color.divider}`,
  overflowY: 'auto',
  fontFamily: vars.font.sans,
  color: vars.color.text,
  '@media': {
    // Under the content: a line above instead of beside, and no height of its own.
    [narrowScreen]: {
      position: 'static',
      maxHeight: 'none',
      paddingLeft: 0,
      paddingTop: vars.space[24],
      borderLeft: 'none',
      borderTop: `1px solid ${vars.color.divider}`,
      overflowY: 'visible',
    },
  },
});

export const header = style({ ...row(vars.space[8]), minHeight: vars.size.target });
export const title = style({
  flex: 1,
  minWidth: 0,
  margin: 0,
  ...text.title,
  color: vars.color.textStrong,
});
export const close = style({ flex: 'none' });
export const body = style({ paddingTop: vars.space[8] });
