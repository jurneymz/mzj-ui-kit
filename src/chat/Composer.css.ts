import { style } from '@vanilla-extract/css';
import { stack } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

export const root = style({ ...stack(vars.space[8]), fontFamily: vars.font.sans });

/** Tools, the box and the button on one line, aligned at the bottom as the box grows. */
export const row = style({ display: 'flex', alignItems: 'flex-end', gap: vars.space[8] });

/** Takes the room between the tools and the button. Its height is set from its text. */
export const box = style({ flex: 1, minWidth: 0 });
