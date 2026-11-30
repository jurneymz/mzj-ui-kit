import { style } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

/**
 * A plain line inside an answer, opened like the DADS disclosure (native <details>): no box around
 * it, so nothing changes size when it opens.
 */
export const root = style({
  maxWidth: '100%',
  fontFamily: vars.font.sans,
  ...text.caption,
  color: vars.color.text,
  whiteSpace: 'normal',
});

export const line = style({ ...row(vars.space[8]), minHeight: vars.size.icon.lg });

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
  selectors: { '&::-webkit-details-marker': { display: 'none' } },
});
export const name = style({ minWidth: 0, overflowWrap: 'anywhere' });

/** After the name. Points down when closed, up when open. */
export const arrow = style({
  flex: 'none',
  selectors: { [`${root}[open] &`]: { transform: 'rotate(180deg)' } },
});

/** Under the name, in line with it (past the 16px icon and the gap), behind a fine line. */
export const details = style({
  maxWidth: proportion.narrow,
  marginLeft: 7,
  padding: `${vars.space[4]} 0 ${vars.space[8]} ${vars.space[16]}`,
  borderLeft: `2px solid ${vars.color.divider}`,
  color: vars.color.textSecondary,
  overflowWrap: 'anywhere',
  whiteSpace: 'pre-wrap',
});
