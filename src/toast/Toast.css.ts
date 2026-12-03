import { keyframes, style, styleVariants } from '@vanilla-extract/css';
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

/**
 * The frame of the DADS notification banner: white, with a 3px line in the colour of its tone.
 * No shadow: the thick line is what sets it apart from the page behind it.
 */
const toastBase = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[12],
  boxSizing: 'border-box',
  width: `min(100%, ${proportion.narrow})`,
  padding: vars.space[16],
  border: '3px solid',
  borderRadius: vars.radius[12],
  background: vars.color.surface,
  fontFamily: vars.font.sans,
  color: vars.color.text,
  pointerEvents: 'auto',
  animation: `${rise} ${vars.motion.enter} both`,
  ...reduceMotion,
});
export const toast = styleVariants({
  info: [toastBase, { borderColor: vars.color.info }],
  success: [toastBase, { borderColor: vars.color.success }],
  warning: [toastBase, { borderColor: vars.color.warning }],
  error: [toastBase, { borderColor: vars.color.error }],
});
export const message = style({ flex: 1, minWidth: 0, margin: 0, ...text.body });
// Pulls the 44px button up and out so the toast keeps its height.
export const close = style({ margin: '-10px -10px -10px 0' });
