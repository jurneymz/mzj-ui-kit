import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { reduceMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

const turn = keyframes({ to: { transform: 'rotate(360deg)' } });

export const root = style({ display: 'inline-flex', flex: 'none' });

const base = style({
  boxSizing: 'border-box',
  border: '2px solid currentColor',
  borderRightColor: 'transparent',
  borderRadius: '50%',
  animation: `${turn} 800ms linear infinite`,
  // Reduced motion: an open ring that stands still. The label still says "Loading".
  ...reduceMotion,
});

export const ring = styleVariants({
  sm: [base, { width: vars.size.icon.sm, height: vars.size.icon.sm }],
  md: [base, { width: vars.size.icon.md, height: vars.size.icon.md }],
  lg: [base, { width: vars.size.icon.xl, height: vars.size.icon.xl, borderWidth: 3 }],
});
