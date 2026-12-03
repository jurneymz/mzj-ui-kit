import { style } from '@vanilla-extract/css';
import { row, stack, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { enter } from '../theme/motion.css';

/** Follows the DADS React example (Disclosure.tsx): no box, the arrow before the words. */
export const root = style({ fontFamily: vars.font.sans, ...text.body, color: vars.color.text });

export const summary = style({
  ...row(vars.space[8]),
  width: 'fit-content',
  maxWidth: '100%',
  minHeight: vars.size.target,
  borderRadius: vars.radius[4],
  listStyle: 'none',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  ':hover': { textDecoration: 'underline' },
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&:focus-visible': { background: vars.color.focusRing },
  },
});

/** In the key colour. Points down when closed, up when open. */
export const arrow = style({
  flex: 'none',
  color: vars.color.keyHover,
  selectors: { [`${root}[open] &`]: { transform: 'rotate(180deg)' } },
});

/** In line with the words of the summary (past the 16px arrow and the gap), behind a fine line. */
export const content = style([
  enter.fade,
  {
    ...stack(vars.space[8]),
    justifyItems: 'start',
    marginLeft: 7,
    padding: `${vars.space[4]} 0 ${vars.space[8]} ${vars.space[16]}`,
    borderLeft: `2px solid ${vars.color.divider}`,
  },
]);
