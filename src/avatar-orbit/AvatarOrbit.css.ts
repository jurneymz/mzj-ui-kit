import { keyframes, style } from '@vanilla-extract/css';
import { reduceMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { centered, text } from '../theme/common.css';

// One lap takes 60s: in the reference design the avatars cover about 4% of the path in 2.6s.
const travel = keyframes({ from: { offsetDistance: '0%' }, to: { offsetDistance: '100%' } });

export const root = style({ position: 'relative', height: 150, overflow: 'hidden' });
export const ring = style({ position: 'absolute', inset: 0, width: '100%', height: '100%' });
export const ringPath = style({ fill: 'none', stroke: vars.color.borderSubtle, strokeWidth: 1.5 });

export const item = style({
  position: 'absolute',
  top: 0,
  left: 0,
  width: vars.size.target,
  height: vars.size.target,
  boxSizing: 'border-box',
  ...centered,
  border: `3px solid ${vars.color.surface}`,
  borderRadius: vars.radius.full,
  background: vars.color.keySubtle,
  color: vars.color.keyText,
  boxShadow: vars.elevation[1],
  fontFamily: vars.font.sans,
  ...text.labelSmall,
  offsetRotate: '0deg',
  offsetAnchor: 'center',
  animation: `${travel} 60s linear infinite`,
  ...reduceMotion,
});

export const center = style({
  position: 'absolute',
  top: 30,
  right: '24%',
  width: vars.size.target,
  height: vars.size.target,
  ...centered,
  borderRadius: vars.radius.full,
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: vars.elevation[1],
});
