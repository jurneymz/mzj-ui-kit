import { style, styleVariants } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars } from './tokens.css';

export const track = style({
  height: 4,
  margin: `0 ${vars.space.headerInset} 12px`,
  borderRadius: vars.radius.pill,
  background: vars.color.line,
  overflow: 'hidden',
  '@media': { [forcedColors]: { height: 6, border: '1px solid CanvasText' } },
});
const fillBase = style({
  height: '100%',
  borderRadius: vars.radius.pill,
  transformOrigin: 'left',
  transition: `transform ${vars.motion.progressLag}, background-color ${vars.motion.fade}`,
});
export const fill = styleVariants({
  idle: [fillBase, { background: 'transparent' }],
  running: [
    fillBase,
    { background: vars.color.running, '@media': { [forcedColors]: { background: 'Highlight' } } },
  ],
  done: [
    fillBase,
    { background: vars.color.done, '@media': { [forcedColors]: { background: 'Highlight' } } },
  ],
});
