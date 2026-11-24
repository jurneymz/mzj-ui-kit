import { style, styleVariants } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: `2px ${vars.space[8]}`,
  border: '1px solid transparent',
  borderRadius: vars.radius[4],
  fontFamily: vars.font.sans,
  ...text.labelSmall,
  whiteSpace: 'nowrap',
  // The fill disappears in forced-colour modes; the border keeps the shape.
  '@media': { [forcedColors]: { borderColor: 'CanvasText' } },
});

export const badge = styleVariants({
  neutral: [base, { background: vars.color.track, color: vars.color.text }],
  info: [base, { background: vars.color.infoSubtle, color: vars.color.infoText }],
  success: [base, { background: vars.color.successSubtle, color: vars.color.successText }],
  warning: [base, { background: vars.color.warningSubtle, color: vars.color.warningText }],
  error: [base, { background: vars.color.errorSubtle, color: vars.color.errorText }],
});
