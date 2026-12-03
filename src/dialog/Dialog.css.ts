import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { reduceMotion } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';
import { text } from '../theme/common.css';

// Measured from a reference design: the panel fades in from a blur over about 5 frames at 30fps.
const panelIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.97)', filter: 'blur(8px)' },
  to: { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' },
});
const backdropIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

export const root = style({
  boxSizing: 'border-box',
  width: `min(100vw - 32px, ${proportion.narrow})`,
  maxHeight: 'calc(100dvh - 32px)',
  padding: vars.space[8],
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius[24],
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: vars.elevation[8],
  fontFamily: vars.font.sans,
  ...text.body,
  overflow: 'auto',
  selectors: {
    '&[open]': { animation: `${panelIn} ${vars.motion.enter} both`, ...reduceMotion },
    '&::backdrop': {
      background: vars.color.overlay,
      animation: `${backdropIn} ${vars.motion.enter} both`,
    },
  },
});

export const body = style({ position: 'relative' });
export const close = style({
  position: 'absolute',
  top: vars.space[8],
  right: vars.space[8],
  zIndex: 1,
});
export const title = style({
  margin: 0,
  ...text.title,
  color: vars.color.textStrong,
});
export const description = style({
  margin: `${vars.space[4]} 0 0`,
  ...text.body,
  lineHeight: vars.lineHeight.loose,
  color: vars.color.textSecondary,
});

// The page behind an open dialog does not scroll.
globalStyle(':root:has(dialog[open])', { overflow: 'hidden' });
