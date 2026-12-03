import { style } from '@vanilla-extract/css';
import { enter } from '../theme/motion.css';

/* The idle message and the stage list take turns in one panel; the newcomer fades in. */
export const fadeIn = style([enter.fade]);
