import { style, styleVariants } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { text } from '../theme/common.css';

// No rounded corners: with the scrolling they would cut the ends of the lines under the rows.
export const root = style({ overflowX: 'auto', ...focusRing });
export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
});
export const caption = style({
  padding: `0 ${vars.space[16]} ${vars.space[16]}`,
  textAlign: 'left',
  ...text.body,
  color: vars.color.textSecondary,
});
export const headCell = style({
  // The DADS table header: a grey band with a black line under it.
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.focusOutline}`,
  background: vars.color.track,
  textAlign: 'left',
  ...text.label,
  color: vars.color.text,
  whiteSpace: 'nowrap',
});
export const row = style({
  transition: `background-color ${vars.motion.change}`,
  ':hover': { background: vars.color.surfaceHover },
});
/** A selected row: the palest key colour. Its checked box says the same without colour. */
export const rowSelected = style({
  background: vars.color.keyTint,
  ':hover': { background: vars.color.keyTint },
});
export const cell = style({
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.divider}`,
  verticalAlign: 'middle',
});
/** A row's header cell: a `th`, but it reads like the other cells. */
export const rowHeader = style([cell, { textAlign: 'left', fontWeight: 'inherit' }]);
export const secondary = style({
  display: 'block',
  ...text.caption,
  color: vars.color.textSecondary,
});
/** A column as narrow as its content. 1% is the way to say "as little as possible" in a table. */
export const fit = style({ width: '1%', whiteSpace: 'nowrap' });

/**
 * The header of a sortable column, as in the DADS React example: the name underlined as a link
 * is, with the two arrows after it.
 */
export const sortButton = style({
  display: 'inline-flex',
  alignItems: 'flex-start',
  gap: vars.space[4],
  padding: 0,
  border: 'none',
  borderRadius: vars.radius[4],
  background: 'none',
  font: 'inherit',
  color: 'inherit',
  textAlign: 'start',
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  cursor: 'pointer',
  ...focusRing,
  ':hover': { textDecorationThickness: 3, textDecorationSkipInk: 'none' },
});
const sortIconBase = style({ flex: 'none', marginTop: 2 });
export const sortIcon = styleVariants({
  up: [sortIconBase],
  down: [sortIconBase, { transform: 'rotate(180deg)' }],
});

/**
 * Above a table whose rows can be selected: how many are, and what can be done with them. It is
 * as tall with nothing selected as with something, so the table under it does not move.
 */
export const selectionBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: `${vars.space[8]} ${vars.space[16]}`,
  minHeight: vars.size.control.md,
  padding: `${vars.space[8]} ${vars.space[16]}`,
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
});
export const selectionCount = style({ margin: 0, ...text.label, color: vars.color.textStrong });
export const selectionHint = style({ margin: 0, color: vars.color.textSecondary });
export const selectionActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space[8],
});
/** "Clear selection", at the far end. */
export const selectionClear = style({ marginLeft: 'auto' });
