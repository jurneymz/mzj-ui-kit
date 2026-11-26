import { style } from '@vanilla-extract/css';
import { row, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** A flat grey block between two lines: part of the page, not a dark terminal window. */
export const root = style({
  borderTop: `1px solid ${vars.color.divider}`,
  borderBottom: `1px solid ${vars.color.divider}`,
  background: vars.color.surfaceSubtle,
  color: vars.color.text,
  // Full width, also inside a message that sizes its pieces to their content.
  justifySelf: 'stretch',
  minWidth: 0,
  whiteSpace: 'normal',
});

export const header = style({
  ...row(vars.space[8]),
  justifyContent: 'space-between',
  paddingLeft: vars.space[16],
  borderBottom: `1px solid ${vars.color.borderSubtle}`,
});
export const language = style({
  fontFamily: vars.font.sans,
  ...text.caption,
  color: vars.color.textSecondary,
});

export const code = style({
  margin: 0,
  padding: vars.space[16],
  overflowX: 'auto',
  fontFamily: vars.font.mono,
  fontSize: vars.fontSize[14],
  lineHeight: vars.lineHeight.base,
  tabSize: 2,
  ...focusRing,
  selectors: { '&:focus-visible': { outlineOffset: -4 } },
});
