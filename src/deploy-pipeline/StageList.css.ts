import { style, styleVariants } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars } from './tokens.css';

export const ROW_HEIGHT = 44; // DADS minimum target height
export const ROW_GAP = 2;
export const LIST_PADDING = 8;

export const root = style({
  display: 'grid',
  gap: ROW_GAP,
  margin: 0,
  padding: `${LIST_PADDING}px 8px`,
  listStyle: 'none',
});

const rowBase = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[12],
  minHeight: ROW_HEIGHT,
  padding: `0 ${vars.space[8]}`,
  borderRadius: vars.radius.row,
  fontSize: vars.text.body.size,
  fontWeight: vars.text.body.weight,
  transition: `background-color ${vars.motion.fade}, color ${vars.motion.fade}`,
});
export const row = styleVariants({
  pending: [rowBase, { color: vars.color.textMuted }],
  active: [
    rowBase,
    {
      color: vars.color.text,
      background: vars.color.runningRow,
      fontWeight: vars.text.label.weight,
      '@media': { [forcedColors]: { outline: '1px solid Highlight', outlineOffset: -1 } },
    },
  ],
  done: [rowBase, { color: vars.color.textBody }],
});
export const rowLabel = style({ flex: 1 });
export const rowMeta = style({
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size, // weight follows the row: bold while the stage runs
  color: vars.color.textMuted,
  fontVariantNumeric: 'tabular-nums',
});
export const rowMetaFaint = style({ color: vars.color.textMuted });
