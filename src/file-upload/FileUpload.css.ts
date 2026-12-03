import { style, styleVariants } from '@vanilla-extract/css';
import { forcedColors, reducedMotion, touch } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { listReset, row, stack, text } from '../theme/common.css';
import { enter } from '../theme/motion.css';

export const root = style({ ...stack(vars.space[12]), width: '100%', minWidth: 0 });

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
  ...text.body,
  color: vars.color.textSecondary,
  // "or drop files here" means nothing on a phone: there is nothing to drag from.
  '@media': { [touch]: { display: 'none' } },
});

export const messages = style({
  ...stack(vars.space[4]),
  ...listReset,
});

export const list = style({
  ...stack(vars.space[8]),
  ...listReset,
});

export const item = style([
  enter.fade,
  {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    alignItems: 'center',
    columnGap: vars.space[8],
    rowGap: vars.space[4],
    padding: `${vars.space[8]} ${vars.space[8]} ${vars.space[8]} ${vars.space[16]}`,
    border: `1px solid ${vars.color.divider}`,
    borderRadius: vars.radius[8],
    fontFamily: vars.font.sans,
    ...text.body,
    color: vars.color.text,
    '@media': { [forcedColors]: { borderColor: 'CanvasText' } },
  },
]);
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
  ...text.caption,
  color: vars.color.textSecondary,
});

const stateBase = style({ display: 'inline-flex', alignItems: 'center', gap: vars.space[4] });
export const state = styleVariants({
  queued: [stateBase],
  uploading: [stateBase],
  done: [stateBase, { color: vars.color.successText }],
  error: [stateBase, { color: vars.color.errorText }],
});

export const actions = style({ ...row(vars.space[4]) });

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
  transition: `transform ${vars.motion.change}`,
  '@media': {
    [reducedMotion]: { transition: 'none' },
    [forcedColors]: { background: 'Highlight' },
  },
});
