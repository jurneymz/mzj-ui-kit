import { style, styleVariants } from '@vanilla-extract/css';
import { forcedColors, reduceMotion } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const body = style({ display: 'grid', gap: vars.space[12], width: '100%', minWidth: 0 });

export const dropzone = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space[16],
  padding: vars.space[16],
  border: `1px dashed ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  selectors: {
    // A file is being dragged over it: solid, thicker edge as well as a tint.
    '&[data-dragging="true"]': {
      borderStyle: 'solid',
      borderColor: vars.color.key,
      outline: `2px solid ${vars.color.key}`,
      background: vars.color.keySubtle,
    },
    '&[data-invalid="true"]': { borderColor: vars.color.error },
    '&[data-disabled="true"]': {
      borderColor: vars.color.disabledOnSurface,
      background: vars.color.surfaceSubtle,
    },
  },
  '@media': {
    [forcedColors]: {
      selectors: { '&[data-dragging="true"]': { outlineColor: 'Highlight' } },
    },
  },
});
export const hint = style({
  margin: 0,
  fontSize: vars.text.body.size,
  lineHeight: vars.text.body.lineHeight,
  color: vars.color.textSecondary,
});

export const messages = style({
  display: 'grid',
  gap: vars.space[4],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const list = style({
  display: 'grid',
  gap: vars.space[8],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const item = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'center',
  columnGap: vars.space[8],
  rowGap: vars.space[4],
  padding: `${vars.space[8]} ${vars.space[8]} ${vars.space[8]} ${vars.space[16]}`,
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: vars.radius[8],
  fontFamily: vars.font.sans,
  fontSize: vars.text.body.size,
  lineHeight: vars.text.body.lineHeight,
  color: vars.color.text,
  '@media': { [forcedColors]: { borderColor: 'CanvasText' } },
});
export const info = style({ minWidth: 0 });
export const name = style({
  margin: 0,
  fontWeight: vars.text.label.weight,
  overflowWrap: 'anywhere',
});
export const meta = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: vars.space[8],
  margin: 0,
  fontSize: vars.text.caption.size,
  color: vars.color.textSecondary,
});

const stateBase = style({ display: 'inline-flex', alignItems: 'center', gap: vars.space[4] });
export const state = styleVariants({
  queued: [stateBase],
  uploading: [stateBase],
  done: [stateBase, { color: vars.color.successText }],
  error: [stateBase, { color: vars.color.errorText }],
});

export const actions = style({ display: 'flex', alignItems: 'center', gap: vars.space[4] });

export const track = style({
  gridColumn: '1 / -1',
  height: 4,
  borderRadius: vars.radius.full,
  background: vars.color.track,
  overflow: 'hidden',
  '@media': { [forcedColors]: { border: '1px solid CanvasText', height: 6 } },
});
export const fill = style({
  width: '100%',
  height: '100%',
  background: vars.color.key,
  transformOrigin: 'left',
  transition: `transform ${vars.motion.base}`,
  ...reduceMotion,
  '@media': {
    ...reduceMotion['@media'],
    [forcedColors]: { background: 'Highlight' },
  },
});
