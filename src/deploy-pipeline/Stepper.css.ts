import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { forcedColors } from '../theme/focus.css';
import { vars as theme } from '../theme/tokens.css';
import { vars } from './tokens.css';
import { centered, text } from '../theme/common.css';

const ping = keyframes({
  '0%': { transform: 'translate(0, -50%)', opacity: 0 },
  '12%': { opacity: 1 },
  '80%': { transform: 'translate(7.5px, -50%)', opacity: 1 },
  '100%': { transform: 'translate(7.5px, -50%)', opacity: 0 },
});
// Below this panel width four columns no longer fit, so the steps stack into rows.
// In rem, so enlarging the text triggers it too.
const narrow = '(max-width: 27.5rem)';
const still = { '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } } };

export const root = style({
  display: 'flex',
  alignItems: 'flex-start',
  margin: 0,
  padding: `${vars.space[24]} ${vars.space[8]}`,
  listStyle: 'none',
  boxSizing: 'border-box',
  '@container': {
    [narrow]: {
      flexDirection: 'column',
      alignItems: 'stretch',
      gap: vars.space[8],
      padding: `${vars.space[12]} ${vars.space[16]}`,
    },
  },
});

/* ---- step ---- */
// Each list item holds the line leading into the step, then the step itself, so the list contains only real steps.
export const item = style({
  display: 'flex',
  alignItems: 'flex-start',
  flex: 'none',
  selectors: { '&:not(:first-child)': { flex: 1 } },
  '@container': { [narrow]: { selectors: { '&:not(:first-child)': { flex: 'none' } } } },
});
export const step = style({
  position: 'relative',
  width: '5.5rem',
  flex: 'none',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  '@container': { [narrow]: { width: '100%', flexDirection: 'row', gap: vars.space[12] } },
});

const tileBase = style({
  position: 'relative',
  width: theme.size.icon.xl,
  height: theme.size.icon.xl,
  boxSizing: 'border-box',
  ...centered,
  borderRadius: vars.radius.tile,
  border: '1px solid transparent',
  transition: `background-color ${vars.motion.fade}, color ${vars.motion.fade}, border-color ${vars.motion.fade}`,
});
export const tile = styleVariants({
  pending: [
    tileBase,
    {
      background: vars.color.tile,
      borderColor: vars.color.tileBorder,
      color: vars.color.textMuted,
    },
  ],
  active: [
    tileBase,
    {
      background: vars.color.runningTile,
      borderColor: vars.color.runningRing,
      borderWidth: 1.5,
      color: vars.color.runningText,
    },
  ],
  done: [
    tileBase,
    {
      background: vars.color.doneTile,
      color: vars.color.doneText,
      '@media': { [forcedColors]: { borderColor: 'CanvasText' } },
    },
  ],
});

/* rotating arc drawn over the active tile border */
export const arc = style({
  position: 'absolute',
  inset: -1.5,
  overflow: 'visible',
  pointerEvents: 'none',
});
export const arcPath = style({
  fill: 'none',
  stroke: vars.color.running,
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeDasharray: '34 100',
  animation: `${keyframes({ to: { strokeDashoffset: -134 } })} 1600ms linear infinite`,
  ...still,
});

export const badge = style({
  position: 'absolute',
  right: -5,
  bottom: -5,
  width: 16,
  height: 16,
  ...centered,
  borderRadius: '50%',
  background: vars.color.panel, // shows through the check mark cut out of the filled icon
  color: vars.color.doneBadge,
  boxShadow: `0 0 0 1.5px ${vars.color.panel}`,
  '@media': { [forcedColors]: { background: 'Canvas', color: 'CanvasText' } },
});

const labelBase = style({
  '@container': { [narrow]: { marginTop: 0, whiteSpace: 'normal' } },
  marginTop: vars.space[8],
  ...text.labelSmall,
  lineHeight: '20px',
  whiteSpace: 'nowrap',
  transition: `color ${vars.motion.fade}`,
});
export const label = styleVariants({
  pending: [labelBase, { color: vars.color.textMuted }],
  active: [labelBase, { color: vars.color.text }],
  done: [labelBase, { color: vars.color.text }],
});

const timeBase = style({
  '@container': { [narrow]: { marginTop: 0, marginLeft: 'auto' } },
  marginTop: vars.space[4],
  fontFamily: vars.font.mono,
  ...text.caption,
  lineHeight: '20px',
  fontVariantNumeric: 'tabular-nums',
});
export const time = styleVariants({
  pending: [timeBase, { color: vars.color.textFaint }],
  active: [timeBase, { color: vars.color.runningText }],
  done: [timeBase, { color: vars.color.doneText }],
});

/* ---- connector ---- */
const connectorBase = style({
  '@container': { [narrow]: { display: 'none' } },
  position: 'relative',
  flex: 1,
  height: 2,
  marginTop: 18,
  borderRadius: 1,
  transition: `background-color ${vars.motion.fade}`,
});
export const connector = styleVariants({
  pending: [
    connectorBase,
    { background: vars.color.line, '@media': { [forcedColors]: { background: 'GrayText' } } },
  ],
  active: [
    connectorBase,
    { background: vars.color.running, '@media': { [forcedColors]: { background: 'Highlight' } } },
  ],
  done: [
    connectorBase,
    { background: vars.color.done, '@media': { [forcedColors]: { background: 'CanvasText' } } },
  ],
});
export const connectorDot = style({
  position: 'absolute',
  left: 3,
  top: '50%',
  width: 7,
  height: 7,
  borderRadius: '50%',
  background: vars.color.running,
  boxShadow: `0 0 0 4px color-mix(in srgb, ${vars.color.running} 18%, transparent)`,
  animation: `${ping} ${vars.motion.ping} linear infinite`,
  ...still,
});
