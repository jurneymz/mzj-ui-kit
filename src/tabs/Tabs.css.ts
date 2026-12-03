import { style, styleVariants, type StyleRule } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { enter } from '../theme/motion.css';

/**
 * The DADS tabs, with the sizes of the DADS React example (Tab.tsx): tabs in a 1px gray-420 frame
 * that share their lines, 16px padding, 16px text at 1.2, a 6px bar at the outer edge of the tab
 * (key 900 when chosen, gray when pointed at), and a panel in the same frame beside them.
 * The tabs can be above, below, left or right of the panel.
 */
const LINE = `1px solid ${vars.color.divider}`;
const BAR = 6;
const PAD = vars.space[16];
/** The side with the bar has room for it. */
const PAD_BAR = `calc(${PAD} + ${BAR - 1}px)`;

export type TabPosition = 'top' | 'bottom' | 'left' | 'right';

const rootBase = style({
  display: 'flex',
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
  overflowWrap: 'anywhere',
});
export const root = styleVariants({
  top: [rootBase, { flexDirection: 'column' }],
  bottom: [rootBase, { flexDirection: 'column' }],
  left: [rootBase, { flexDirection: 'row' }],
  right: [rootBase, { flexDirection: 'row' }],
});

/**
 * The line between the tabs and the panel runs on past the last tab, so tabs and panel read as
 * one frame. The 1px of padding is room for the first line, which the tabs pull outward.
 */
const listBase = style({ display: 'flex', '::after': { content: '""', flex: 1 } });
export const list = styleVariants({
  top: [listBase, { flexWrap: 'wrap', paddingLeft: 1, '::after': { borderBottom: LINE } }],
  bottom: [listBase, { flexWrap: 'wrap', paddingLeft: 1, '::after': { borderTop: LINE } }],
  left: [
    listBase,
    { flexDirection: 'column', flex: 'none', paddingTop: 1, '::after': { borderRight: LINE } },
  ],
  right: [
    listBase,
    { flexDirection: 'column', flex: 'none', paddingTop: 1, '::after': { borderLeft: LINE } },
  ],
});

const tabBase = style({
  position: 'relative',
  boxSizing: 'border-box',
  minHeight: vars.size.target,
  border: LINE,
  background: vars.color.surface,
  font: 'inherit',
  lineHeight: vars.lineHeight.tight,
  color: 'inherit',
  textAlign: 'start',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  '::before': { content: '""', position: 'absolute' },
  selectors: {
    '&:focus-visible': { zIndex: 1 },
    '&[aria-selected="false"]:hover': {
      background: vars.color.surfaceSubtle,
      textDecoration: 'underline',
    },
    '&[aria-selected="false"]:hover::before': { background: vars.color.divider },
    // Chosen: the bar, the weight and the missing line toward the panel, never colour alone.
    '&[aria-selected="true"]': { fontWeight: vars.fontWeight.bold, cursor: 'default' },
    '&[aria-selected="true"]::before': { background: vars.color.key },
  },
  '@media': {
    [forcedColors]: {
      selectors: {
        '&[aria-selected="true"]::before': { background: 'ButtonText' },
        '&[aria-selected="true"]::after': { background: 'Canvas' },
      },
    },
  },
});

/** Where the bar is, where the room for it is, and which line of the chosen tab is covered. */
function tabAt(position: TabPosition): StyleRule {
  const pads: Record<TabPosition, string> = { top: PAD, right: PAD, bottom: PAD, left: PAD };
  pads[position] = PAD_BAR;

  const bars: Record<TabPosition, StyleRule> = {
    top: { inset: '-1px -1px auto', height: BAR },
    bottom: { inset: 'auto -1px -1px', height: BAR },
    left: { inset: '-1px auto -1px -1px', width: BAR },
    right: { inset: '-1px -1px -1px auto', width: BAR },
  };
  // The chosen tab has no line toward the panel. A white strip covers it between the two side
  // lines, which stay whole (changing the colour of the border would notch their ends).
  const cover: Record<TabPosition, StyleRule> = {
    top: { inset: 'auto 0 -1px', height: 1 },
    bottom: { inset: '-1px 0 auto', height: 1 },
    left: { inset: '0 -1px 0 auto', width: 1 },
    right: { inset: '0 auto 0 -1px', width: 1 },
  };
  const across = position === 'top' || position === 'bottom';

  return {
    // Neighbours share one line: each tab covers the line of the one before it.
    margin: across ? '0 0 0 -1px' : '-1px 0 0 0',
    padding: `${pads.top} ${pads.right} ${pads.bottom} ${pads.left}`,
    '::before': bars[position],
    selectors: {
      '&[aria-selected="true"]::after': {
        content: '""',
        position: 'absolute',
        background: vars.color.surface,
        ...cover[position],
      },
    },
  };
}

export const tab = styleVariants({
  top: [tabBase, tabAt('top')],
  bottom: [tabBase, tabAt('bottom')],
  left: [tabBase, tabAt('left')],
  right: [tabBase, tabAt('right')],
});

/** The label over an unseen bold copy of itself: the wider of the two sets the width of the tab. */
export const label = style({ display: 'inline-grid' });
export const sizer = style({
  height: 0,
  fontWeight: vars.fontWeight.bold,
  visibility: 'hidden',
  userSelect: 'none',
});

const panelBase = style([
  enter.fade,
  {
    padding: PAD,
    border: LINE,
    background: vars.color.surface,
    ...focusRing,
  },
]);
/** The frame of the panel is open on the side of the tabs: their line is its line there. */
export const panel = styleVariants({
  top: [panelBase, { borderTop: 'none' }],
  bottom: [panelBase, { borderBottom: 'none' }],
  left: [panelBase, { flex: 1, minWidth: 0, borderLeft: 'none' }],
  right: [panelBase, { flex: 1, minWidth: 0, borderRight: 'none' }],
});
