import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, row, stack, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

export const list = style({ ...listReset, fontFamily: vars.font.sans, color: vars.color.text });

/** A row with a line under it, as a source in a `SourceList`: a list to work through, not cards. */
export const item = style({
  ...stack(vars.space[8]),
  padding: `${vars.space[16]} ${vars.space[8]}`,
  borderBottom: `1px solid ${vars.color.divider}`,
});
export const title = style({ margin: 0, ...text.label, color: vars.color.textStrong });
/**
 * Why the change is suggested, and where that comes from. Body size, not smaller: a `CitationMark`
 * at its end is as tall as the line, and must stay tall enough to press.
 */
export const reason = style({ margin: 0, ...text.body, color: vars.color.textSecondary });

/** The text once decided. A dismissed suggestion steps back: it is no longer something to do. */
// The line height of `TextDiff`, so the row is as tall decided as it was waiting.
const textBase = style({
  margin: 0,
  ...text.body,
  lineHeight: vars.lineHeight.loose,
  overflowWrap: 'anywhere',
});
export const settled = styleVariants({
  accepted: [textBase],
  dismissed: [textBase, { color: vars.color.textSecondary }],
});

/**
 * The buttons and the outcome take turns in a row of the same height, so the list does not jump
 * when a suggestion is decided.
 */
export const actions = style({
  ...row(vars.space[8]),
  flexWrap: 'wrap',
  minHeight: vars.size.target,
});
const outcomeBase = style({ ...row(vars.space[8]), margin: 0, ...text.label });
export const outcome = styleVariants({
  accepted: [outcomeBase],
  // Words only, in grey: nothing happened, so there is nothing to mark with an icon.
  dismissed: [outcomeBase, { fontWeight: vars.fontWeight.normal, color: vars.color.textSecondary }],
});
