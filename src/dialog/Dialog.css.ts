import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { reduceMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

// Measured from a reference design: the panel fades in from a blur over about 5 frames at 30fps.
const panelIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.97)', filter: 'blur(8px)' },
  to: { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' },
});
const backdropIn = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

export const dialog = style({
  boxSizing: 'border-box',
  width: 'min(100vw - 32px, 420px)',
  maxHeight: 'calc(100dvh - 32px)',
  padding: vars.space[8],
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius[24],
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: vars.elevation[8],
  fontFamily: vars.font.sans,
  fontSize: vars.text.body.size,
  lineHeight: vars.text.body.lineHeight,
  overflow: 'auto',
  selectors: {
    '&[open]': { animation: `${panelIn} 180ms ease-out both`, ...reduceMotion },
    '&::backdrop': {
      background: vars.color.overlay,
      animation: `${backdropIn} 180ms ease-out both`,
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
  fontSize: vars.text.title.size,
  fontWeight: vars.text.title.weight,
  lineHeight: vars.text.title.lineHeight,
  color: vars.color.textStrong,
});
export const description = style({
  margin: `${vars.space[4]} 0 0`,
  fontSize: vars.text.body.size,
  lineHeight: vars.lineHeight.loose,
  color: vars.color.textSecondary,
});

// The page behind an open dialog does not scroll.
globalStyle(':root:has(dialog[open])', { overflow: 'hidden' });
