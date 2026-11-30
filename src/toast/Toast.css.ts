import { keyframes, style } from '@vanilla-extract/css';
import { stack, text } from '../theme/common.css';
import { reduceMotion } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';

const rise = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});

/** Bottom centre of the screen, above the page. Clicks pass through the empty part. */
export const region = style({
  position: 'fixed',
  insetInline: 0,
  bottom: vars.space[24],
  zIndex: 1000,
  ...stack(vars.space[8]),
  justifyItems: 'center',
  padding: `0 ${vars.space[16]}`,
  pointerEvents: 'none',
});

export const toast = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[12],
  boxSizing: 'border-box',
  width: `min(100%, ${proportion.narrow})`,
  padding: vars.space[16],
  border: `1px solid ${vars.color.divider}`,
  borderRadius: vars.radius[12],
  background: vars.color.surface,
  boxShadow: vars.elevation[8],
  fontFamily: vars.font.sans,
  color: vars.color.text,
  pointerEvents: 'auto',
  animation: `${rise} 200ms ease-out both`,
  ...reduceMotion,
});
export const message = style({ flex: 1, minWidth: 0, margin: 0, ...text.body });
// Pulls the 44px button up and out so the toast keeps its height.
export const close = style({ margin: '-10px -10px -10px 0' });
