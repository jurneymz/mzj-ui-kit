import { style } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** A quiet outlined row inside an answer. Opening follows the DADS disclosure (native <details>). */
export const root = style({
  boxSizing: 'border-box',
  // One fixed width, open or closed and whatever the name, so nothing around it moves when it opens.
  // It only gets narrower when its place is narrower than this.
  width: 'min(28em, 100%)',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  fontFamily: vars.font.sans,
  ...text.caption,
  color: vars.color.text,
  whiteSpace: 'normal',
});

const rowPadding = `${vars.space[8]} ${vars.space[12]}`;
export const line = style({ ...row(vars.space[8]), padding: rowPadding });

export const summary = style({
  ...row(vars.space[8]),
  minHeight: vars.size.target,
  boxSizing: 'border-box',
  padding: rowPadding,
  borderRadius: vars.radius[8],
  listStyle: 'none',
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  ':hover': { textDecoration: 'underline' },
  selectors: { '&::-webkit-details-marker': { display: 'none' } },
});
export const name = style({ flex: 1, minWidth: 0, overflowWrap: 'anywhere' });

/** At the right end. Points down when closed, up when open. */
export const arrow = style({
  flex: 'none',
  marginLeft: 'auto',
  selectors: { [`${root}[open] &`]: { transform: 'rotate(180deg)' } },
});

export const details = style({
  padding: vars.space[12],
  borderTop: `1px solid ${vars.color.divider}`,
  fontFamily: vars.font.mono,
  overflowWrap: 'anywhere',
  whiteSpace: 'pre-wrap',
});
