import { style } from '@vanilla-extract/css';
import { vars } from './tokens.css';

export const root = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[8],
  height: 28,
  padding: `0 ${vars.space[12]}`,
  border: '1px solid transparent',
  boxSizing: 'border-box',
  borderRadius: vars.radius.pill,
  background: vars.color.chip,
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size, // weight and line height come from the header around it
  color: vars.color.textMuted,
  whiteSpace: 'nowrap',
});
export const sha = style({ color: vars.color.chipText });
