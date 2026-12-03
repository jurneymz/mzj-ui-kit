import { globalStyle, style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

/** The DADS search box: the text box takes the room, the button follows it. */
export const searchBox = style({ display: 'flex', gap: vars.space[8], minWidth: 0 });
export const searchInput = style({ flex: 1, minWidth: 0 });

export const filterBar = style({
  display: 'grid',
  gap: vars.space[12],
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
/**
 * The search box and the filters on one line, aligned at the bottom (the filters have a label
 * above them, the search box has none). On a narrow screen they go one under the other.
 */
export const filterControls = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: vars.space[16],
});
/** The search box takes what the filters leave, and goes to its own line under a sidebar's width. */
globalStyle(`${filterControls} > ${searchBox}`, { flex: `1 1 ${proportion.sidebar}` });
/** A filter: as wide as a short choice needs, wider on a line of its own. */
export const filterField = style({ flex: '0 1 12em', minWidth: '10em' });
/** What was found at the left, "Clear filters" after it. As tall with the button as without. */
export const filterSummary = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: `${vars.space[4]} ${vars.space[16]}`,
  minHeight: vars.size.control.sm,
});
export const filterResult = style({ margin: 0, ...text.body, color: vars.color.textSecondary });
