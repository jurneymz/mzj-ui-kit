import { style } from '@vanilla-extract/css';
import { vars } from './tokens.css';
import { centered, text } from '../theme/common.css';

export const ready = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[12],
  minHeight: 96,
  padding: vars.space[16],
  boxSizing: 'border-box',
});
export const tile = style({
  width: 40,
  height: 40,
  flex: 'none',
  ...centered,
  borderRadius: vars.radius.tile,
  background: vars.color.tile,
  border: `1px solid ${vars.color.tileBorder}`,
  color: vars.color.textMuted,
  boxSizing: 'border-box',
});
export const title = style({
  margin: 0,
  ...text.label,
  lineHeight: '24px',
  color: vars.color.textBody,
});
export const description = style({
  margin: 0,
  ...text.caption,
  lineHeight: '21px',
  color: vars.color.textMuted,
});
