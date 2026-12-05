import { style } from '@vanilla-extract/css';
import { stack, text } from '../theme/common.css';
import { focusRing, narrowScreen } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** The circle with the arrow: 32px, 24px on a narrow screen. The words start after it and a gap. */
const MARK = '2em';
const GAP = vars.space[16];
const INDENT = `calc(${MARK} + ${GAP})`;

/** The DADS accordion: a line above the first item and under every item, no box. */
export const root = style({
  borderTop: `1px solid ${vars.color.divider}`,
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
});

export const item = style({ borderBottom: `1px solid ${vars.color.divider}` });

/** The whole line is pressed: the circle, the heading and the room beside them. */
export const summary = style({
  position: 'relative',
  display: 'block',
  minHeight: vars.size.target,
  padding: `${vars.space[12]} ${vars.space[16]} ${vars.space[12]} ${INDENT}`,
  borderRadius: vars.radius[4],
  listStyle: 'none',
  cursor: 'pointer',
  transition: `background-color ${vars.motion.change}`,
  ...focusRing,
  ':hover': { background: vars.color.surfaceHover },
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&:focus-visible': { background: vars.color.focusRing },
  },
  '@media': { [narrowScreen]: { paddingRight: vars.space[8] } },
});

/** A white circle with a line in the key colour, the arrow in it. It turns over when open. */
export const mark = style({
  position: 'absolute',
  top: vars.space[12],
  left: vars.space[4],
  display: 'grid',
  placeItems: 'center',
  boxSizing: 'border-box',
  width: MARK,
  height: MARK,
  border: '1px solid currentColor',
  borderRadius: '50%',
  background: vars.color.surface,
  color: vars.color.keyHover,
  transition: `transform ${vars.motion.change}`,
  selectors: {
    [`${summary}:hover &`]: { outline: '2px solid currentColor' },
    [`${item}[open] &`]: { transform: 'rotate(180deg)' },
  },
  '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
});

/** As tall as the circle beside it, so one line of heading sits in its middle. */
export const title = style({
  display: 'flex',
  alignItems: 'center',
  minHeight: MARK,
  margin: 0,
  ...text.label,
  fontSize: 'inherit',
  color: vars.color.textStrong,
});

/** Under the heading, in line with its words. */
export const content = style({
  ...stack(vars.space[8]),
  padding: `${vars.space[8]} ${vars.space[16]} ${vars.space[24]} ${INDENT}`,
});
