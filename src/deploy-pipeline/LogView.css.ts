import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { vars } from './tokens.css';
import { text } from '../theme/common.css';

// New lines slide in rather than fade, so their text is at full contrast from the first frame.
const appear = keyframes({
  from: { transform: 'translateY(4px)' },
  to: { transform: 'translateY(0)' },
});
const blink = keyframes({ '0%, 55%': { opacity: 1 }, '56%, 100%': { opacity: 0 } });
const still = { '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } } };

// Tall enough for six lines so the card does not jump as lines arrive; grows if lines wrap.
export const root = style({
  minHeight: 164,
  boxSizing: 'border-box',
  margin: 0,
  padding: vars.space[16],
  overflow: 'hidden',
  fontFamily: vars.font.mono,
  ...text.caption,
  lineHeight: '22px',
});

const lineBase = style({
  display: 'flex',
  gap: vars.space[8],
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
  animation: `${appear} ${vars.motion.enter} both`,
  ...still,
});
export const line = styleVariants({
  command: [lineBase, { color: vars.color.logCommand }],
  step: [lineBase, { color: vars.color.logLine }],
  success: [lineBase, { color: vars.color.doneText }],
});
export const prefix = style({
  flex: 'none',
  minWidth: '1ch',
  display: 'inline-flex',
  alignItems: 'center',
});
export const cursor = style({
  display: 'inline-block',
  width: 8,
  height: 14,
  marginTop: vars.space[4],
  background: vars.color.cursor,
  animation: `${blink} 1100ms steps(1) infinite`,
  ...still,
});
