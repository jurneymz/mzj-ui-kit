import { style } from '@vanilla-extract/css';
import { listReset, text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

/**
 * The DADS breadcrumbs: the pages in a line that wraps, a 12px arrow with 8px at each side between
 * them, links in the DADS link style and the current page as plain text.
 */
export const list = style({
  ...listReset,
  fontFamily: vars.font.sans,
  ...text.body,
  lineHeight: vars.lineHeight.tight,
  color: vars.color.text,
});
export const item = style({ display: 'inline', overflowWrap: 'anywhere' });
export const arrow = style({ margin: `0 ${vars.space[8]}`, verticalAlign: 'baseline' });
