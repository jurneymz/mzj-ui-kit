import { style } from '@vanilla-extract/css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const iconButton = style({
  display: 'inline-grid',
  placeItems: 'center',
  width: 44, // DADS minimum target size
  height: 44,
  padding: 0,
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius.full,
  background: vars.color.text,
  color: vars.color.textOnFill,
  cursor: 'pointer',
  transition: `background-color ${vars.motion.fast}`,
  ':hover': { background: vars.color.textStrong },
  ...focusRing,
});
