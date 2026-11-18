import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** Search box of the icon gallery. Storybook only. */
export const search = style({
  height: 48,
  padding: '0 16px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: 8,
  font: 'inherit',
  fontWeight: 400,
  color: 'inherit',
  background: vars.color.surface,
  ...focusRing,
});
