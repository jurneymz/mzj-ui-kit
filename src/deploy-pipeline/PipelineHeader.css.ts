import { style } from '@vanilla-extract/css';
import { vars } from './tokens.css';

export const header = style({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '4px 8px',
  minHeight: 64,
  padding: `12px ${vars.space.headerInset} 4px`,
  boxSizing: 'border-box',
});
export const title = style({
  margin: 0,
  fontSize: vars.fontSize[18],
  fontWeight: vars.fontWeight.bold,
  lineHeight: '24px',
});
export const spacer = style({ flex: 1 });
