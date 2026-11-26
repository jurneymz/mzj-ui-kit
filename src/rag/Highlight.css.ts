import { style } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** A pale yellow fill and bold text: weight carries the meaning where colour cannot. */
export const root = style({
  padding: '0 2px',
  borderRadius: 2,
  background: vars.color.warningSubtle,
  color: 'inherit',
  fontWeight: vars.fontWeight.bold,
  '@media': { [forcedColors]: { background: 'Mark', color: 'MarkText' } },
});
