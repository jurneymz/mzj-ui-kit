import { style, styleVariants } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars } from './tokens.css';

const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[8],
  fontSize: vars.text.labelSmall.size,
  fontWeight: vars.text.labelSmall.weight,
  whiteSpace: 'nowrap',
  transition: `color ${vars.motion.fade}`,
});
export const indicator = styleVariants({
  idle: [base, { color: vars.color.textMuted }],
  running: [base, { color: vars.color.runningText }],
  done: [base, { color: vars.color.doneText }],
});

const dotBase = style({
  '@media': { [forcedColors]: { background: 'CanvasText' } },
  width: 8,
  height: 8,
  borderRadius: '50%',
  transition: `background-color ${vars.motion.fade}`,
});
export const dot = styleVariants({
  idle: [dotBase, { background: vars.color.idleDot }],
  running: [dotBase, { background: vars.color.running }],
  done: [dotBase, { background: vars.color.done }],
});
