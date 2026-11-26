import { style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/**
 * As wide as the message it sits in, whatever is inside, so the card keeps its size when the
 * buttons give way to the outcome.
 */
export const root = style({ justifySelf: 'stretch', alignSelf: 'stretch', minWidth: 0 });

/** Reject first, the main action last, as in `ConfirmDialog`. */
export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[8],
  marginTop: vars.space[16],
});
export const outcome = style({ margin: `${vars.space[8]} 0 0`, ...text.label });
