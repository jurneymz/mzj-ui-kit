import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { reduceMotion } from '../theme/focus.css';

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
  sm: [base, { width: 16, height: 16 }],
  md: [base, { width: 24, height: 24 }],
  lg: [base, { width: 40, height: 40, borderWidth: 3 }],
});
