import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from './tokens.css';

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: 8,
  minHeight: 76,
  padding: `12px ${vars.space.headerInset} 16px`,
  boxSizing: 'border-box',
});
const base = style({
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size,
  fontVariantNumeric: 'tabular-nums',
  whiteSpace: 'pre-wrap',
});
export const summary = styleVariants({
  idle: [base, { color: vars.color.footerText }],
  running: [base, { color: vars.color.footerText }],
  done: [base, { color: vars.color.doneText }],
});
export const faint = style({ color: vars.color.textFaint });
