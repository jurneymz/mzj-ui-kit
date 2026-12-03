import { keyframes, style } from '@vanilla-extract/css';
import { reduceMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

const appear = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });

/* The idle message and the stage list take turns in one panel; the newcomer fades in. */
export const fadeIn = style({ animation: `${appear} ${vars.motion.enter} both`, ...reduceMotion });
