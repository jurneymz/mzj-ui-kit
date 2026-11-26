import { keyframes, style } from '@vanilla-extract/css';
import { stack } from '../theme/common.css';
import { forcedColors, reducedMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

const pulse = keyframes({ '50%': { opacity: 0.5 } });

export const root = style({ ...stack(vars.space[12]), padding: `${vars.space[4]} 0` });

/** As tall as a line of body text is high. The last line is shorter, like the end of a paragraph. */
export const line = style({
  display: 'block',
  height: '1em',
  borderRadius: vars.radius[4],
  background: vars.color.track,
  animation: `${pulse} 1.6s ease-in-out infinite`,
  selectors: { '&:last-child': { width: '60%' } },
  '@media': {
    // Still, for people who ask for reduced motion: the grey lines alone say "not here yet".
    [reducedMotion]: { animation: 'none' },
    [forcedColors]: { background: 'GrayText' },
  },
});
