import { style } from '@vanilla-extract/css';
import { vars } from './tokens.css';

export const ready = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 96,
  padding: '16px',
  boxSizing: 'border-box',
});
export const tile = style({
  width: 40,
  height: 40,
  flex: 'none',
  display: 'grid',
  placeItems: 'center',
  borderRadius: vars.radius.tile,
  background: vars.color.tile,
  border: `1px solid ${vars.color.tileBorder}`,
  color: vars.color.textMuted,
  boxSizing: 'border-box',
});
export const title = style({
  margin: 0,
  fontSize: vars.text.label.size,
  fontWeight: vars.text.label.weight,
  lineHeight: '24px',
  color: vars.color.textBody,
});
export const description = style({
  margin: 0,
  fontSize: vars.text.caption.size,
  lineHeight: '21px',
  color: vars.color.textMuted,
});
