import { style, styleVariants } from '@vanilla-extract/css';
import { stack, text as textStyle } from '../theme/common.css';
import { vars } from '../theme/tokens.css';

const base = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: vars.space[12],
  padding: vars.space[16],
  border: '3px solid', // the DADS notification banner
  borderRadius: vars.radius[12],
  background: vars.color.surface,
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

export const root = styleVariants({
  info: [base, { borderColor: vars.color.info }],
  success: [base, { borderColor: vars.color.success }],
  warning: [base, { borderColor: vars.color.warning }],
  error: [base, { borderColor: vars.color.error }],
});

// The 24px icon sits on the first line of the title (16px x 1.5 line height = 24px).
export const icon = style({});
export const text = style({ ...stack(vars.space[4]), flex: 1, minWidth: 0 });
export const title = style({ margin: 0, ...textStyle.label, color: vars.color.textStrong });
export const body = style({ ...textStyle.body });
// Pulls the 44px button up and out so the banner keeps its height.
export const close = style({ margin: '-10px -10px -10px 0' });
