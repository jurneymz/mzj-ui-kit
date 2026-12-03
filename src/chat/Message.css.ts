import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, row, stack, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';
import { enter } from '../theme/motion.css';

/** The scrolling region. Give its place a height (see the examples). */
export const log = style({
  minHeight: 0,
  padding: vars.space[16],
  overflowY: 'auto',
  borderRadius: vars.radius[8],
  fontFamily: vars.font.sans,
  color: vars.color.text,
  ...focusRing,
});
export const list = style({ ...listReset, ...stack(vars.space[24]) });

const messageBase = style([
  enter.rise,
  {
    display: 'flex',
    alignItems: 'flex-start',
    gap: vars.space[8],
    minWidth: 0,
  },
]);
export const message = styleVariants({
  other: [messageBase],
  // Mine: pushed to the right, the avatar (if any) after the bubble.
  own: [messageBase, { flexDirection: 'row-reverse' }],
  plain: [messageBase],
});

export const content = style({
  ...stack(vars.space[4]),
  minWidth: 0,
  // A bubble is at most the narrow column: short lines, and room beside it to tell who spoke.
  maxWidth: `min(${proportion.narrow}, 85%)`,
  selectors: {
    // A plain answer takes its full width from the start, so nothing inside it (a tool call, the
    // text as it arrives) changes the width while it is being written.
    [`${message.plain} &`]: { flex: 1, maxWidth: 'none' },
  },
});
export const meta = style({
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  margin: 0,
  ...text.caption,
  color: vars.color.textSecondary,
  selectors: { [`${message.own} &`]: { justifyContent: 'flex-end' } },
});
export const author = style({ fontWeight: vars.fontWeight.bold, color: vars.color.text });

const bubble = style({
  padding: `${vars.space[12]} ${vars.space[16]}`,
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius[12],
  ...text.body,
  overflowWrap: 'anywhere',
  whiteSpace: 'pre-wrap', // line breaks typed in the composer are kept
});
export const body = styleVariants({
  other: [bubble, { background: vars.color.track }],
  own: [bubble, { background: vars.color.keySubtleActive }],
  // No bubble: an answer of several paragraphs reads better at full width.
  // A tool call, the text and a spinner stack with a little room between them.
  plain: {
    ...stack(vars.space[8]),
    justifyItems: 'start',
    ...text.body,
    overflowWrap: 'anywhere',
    whiteSpace: 'pre-wrap',
  },
});
export const footer = style({
  ...row(vars.space[4]),
  flexWrap: 'wrap',
  selectors: { [`${message.own} &`]: { justifyContent: 'flex-end' } },
});
