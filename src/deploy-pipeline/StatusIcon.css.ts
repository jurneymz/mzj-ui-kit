import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars } from './tokens.css';
import { centered } from '../theme/common.css';

const spin = keyframes({ to: { transform: 'rotate(360deg)' } });
const base = style({
  width: 16,
  height: 16,
  flex: 'none',
  boxSizing: 'border-box',
  borderRadius: '50%',
  ...centered,
});

export const icon = styleVariants({
  pending: [base, { width: 12, height: 12, margin: 2, border: `1.5px solid ${vars.color.ring}` }],
  active: [
    base,
    {
      width: 14,
      height: 14,
      margin: 1,
      border: '1.75px solid transparent',
      borderTopColor: vars.color.running,
      borderRightColor: vars.color.running,
      animation: `${spin} ${vars.motion.spin} linear infinite`,
      '@media': {
        '(prefers-reduced-motion: reduce)': { animation: 'none' },
        // transparent borders turn solid in forced-colour modes, which would make the spinner a full ring
        [forcedColors]: {
          borderColor: 'Canvas',
          borderTopColor: 'Highlight',
          borderRightColor: 'Highlight',
        },
      },
    },
  ],
  done: [base, { color: vars.color.done, '@media': { [forcedColors]: { color: 'CanvasText' } } }],
});
