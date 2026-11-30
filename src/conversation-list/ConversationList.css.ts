import { style } from '@vanilla-extract/css';
import { listReset, text } from '../theme/common.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

export const root = style({ display: 'grid', gap: vars.space[24], fontFamily: vars.font.sans });

/** The period above its conversations: small, bold and grey, as a heading inside a menu. */
export const groupLabel = style({
  margin: 0,
  padding: `${vars.space[4]} ${vars.space[16]} ${vars.space[4]} ${proportion.frameInset}`,
  ...text.caption,
  fontWeight: vars.fontWeight.bold,
  color: vars.color.textSecondary,
});
export const group = style({ ...listReset });

/** The link takes the room; the button for the actions keeps its 44px at the right. */
export const item = style({
  display: 'flex',
  alignItems: 'center',
  minWidth: 0,
  selectors: {
    // The whole row is tinted, not only the link: the button for the actions belongs to the row.
    '&:has(> [aria-current="page"])': { background: vars.color.keySubtleActive },
    // Pointing anywhere on the row, the button included, shows which conversation it is.
    '&:hover:not(:has(> [aria-current="page"]))': { background: vars.color.track },
  },
});
export const link = style({ flex: 1, minWidth: 0 });
/** A long title wraps and is never cut off: cut text cannot be read by anyone. */
export const title = style({ overflowWrap: 'anywhere' });
export const actions = style({ flex: 'none', marginRight: vars.space[4] });
