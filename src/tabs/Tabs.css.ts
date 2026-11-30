import { style, styleVariants } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/**
 * The DADS tabs (top position), with the sizes of the DADS React example (Tab.tsx): tabs in a
 * 1px gray-420 frame that share their lines, 16px padding, 16px text at 1.2, a 6px bar above the
 * tab (key 900 when chosen, gray when pointed at), and a panel in the same frame under them.
 */
const LINE = `1px solid ${vars.color.divider}`;
const BAR = 6;

export const root = style({
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
  overflowWrap: 'anywhere',
});

/** The line under the tabs runs on to the right edge, so tabs and panel read as one frame. */
export const list = style({
  display: 'flex',
  flexWrap: 'wrap',
  // Room for the first line and the focus ring, which would otherwise be cut off.
  paddingLeft: 1,
  '::after': { content: '""', flex: 1, borderBottom: LINE },
});

const tabBase = style({
  position: 'relative',
  boxSizing: 'border-box',
  minHeight: vars.size.target,
  margin: '0 0 0 -1px',
  padding: `calc(${vars.space[16]} + ${BAR - 1}px) ${vars.space[16]} ${vars.space[16]}`,
  border: LINE,
  background: vars.color.surface,
  font: 'inherit',
  lineHeight: vars.lineHeight.tight,
  color: 'inherit',
  textAlign: 'start',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  '::before': {
    content: '""',
    position: 'absolute',
    inset: '-1px -1px auto',
    height: BAR,
  },
  selectors: { '&:focus-visible': { zIndex: 1 } },
});

export const tab = styleVariants({
  other: [
    tabBase,
    {
      selectors: {
        '&:hover': { background: vars.color.surfaceSubtle, textDecoration: 'underline' },
        '&:hover::before': { background: vars.color.divider },
      },
    },
  ],
  // Bar, weight and the missing line under it together: never by colour alone.
  selected: [
    tabBase,
    {
      borderBottomColor: vars.color.surface,
      fontWeight: vars.fontWeight.bold,
      cursor: 'default',
      '::before': { background: vars.color.key },
      '@media': {
        [forcedColors]: { borderBottomColor: 'Canvas', '::before': { background: 'ButtonText' } },
      },
    },
  ],
});

/** The label over an unseen bold copy of itself: the wider of the two sets the width of the tab. */
export const label = style({ display: 'inline-grid' });
export const sizer = style({
  height: 0,
  fontWeight: vars.fontWeight.bold,
  visibility: 'hidden',
  userSelect: 'none',
});

export const panel = style({
  padding: vars.space[16],
  border: LINE,
  borderTop: 'none',
  background: vars.color.surface,
  ...focusRing,
});
