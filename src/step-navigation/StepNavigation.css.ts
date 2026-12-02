import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, text } from '../theme/common.css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/**
 * The DADS step navigation, with the sizes of the DADS React example (StepNavigation.tsx), normal
 * size: a 44px circle with a 2px line and a 20px bold number, 4px around it, a 1px line between the
 * circles at their middle, the title 24px under the circle in 18px bold, the description 8px under
 * that. Done: a grey circle with a tick at its top right. Now: a filled circle with a ring around it.
 */
const CIRCLE = 44;
const AROUND = 4;
/** From the top of a step to the middle of its circle: where the line between the steps runs. */
const MIDDLE = AROUND + CIRCLE / 2;
const LINE = `1px solid ${vars.color.text}`;

const rootBase = style({
  // Keeps the lines, which sit behind the circles, in front of whatever is behind the steps.
  isolation: 'isolate',
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
  overflowWrap: 'anywhere',
});
export const root = styleVariants({
  /** Steps side by side. Too many for the width: the row scrolls sideways. */
  horizontal: [rootBase, { overflowX: 'auto', padding: '6px 0', ...focusRing }],
  vertical: [rootBase],
});

export const list = styleVariants({
  horizontal: [{ ...listReset, display: 'flex' }],
  vertical: [{ ...listReset, display: 'flex', flexDirection: 'column' }],
});

const stepBase = style({ position: 'relative' });
const lineBase = { content: '""', position: 'absolute', zIndex: -1 } as const;

export const step = styleVariants({
  horizontal: [
    stepBase,
    {
      flex: '1 1 0',
      minWidth: '10em',
      padding: `0 ${vars.space[16]}`,
      textAlign: 'center',
      selectors: {
        // Half a line to the left and half to the right; none before the first or after the last.
        '&:not(:first-child)::before': {
          ...lineBase,
          top: MIDDLE,
          right: '50%',
          width: '50%',
          borderBottom: LINE,
        },
        '&:not(:last-child)::after': {
          ...lineBase,
          top: MIDDLE,
          left: '50%',
          width: '50%',
          borderBottom: LINE,
        },
      },
    },
  ],
  vertical: [
    stepBase,
    {
      paddingBottom: vars.space[24],
      selectors: {
        '&:last-child': { paddingBottom: 0 },
        '&:not(:first-child)::before': {
          ...lineBase,
          top: 0,
          left: MIDDLE,
          height: vars.space[32],
          borderRight: LINE,
        },
        '&:not(:last-child)::after': {
          ...lineBase,
          bottom: 0,
          left: MIDDLE,
          height: `calc(100% - ${vars.space[32]})`,
          borderRight: LINE,
        },
      },
    },
  ],
});

/** Circle and title: under one another across, side by side down. */
export const header = styleVariants({
  horizontal: [{ display: 'block' }],
  vertical: [{ display: 'flex', alignItems: 'baseline', gap: vars.space[16], textAlign: 'start' }],
});

const numberBase = style({
  position: 'relative',
  display: 'grid',
  placeContent: 'center',
  boxSizing: 'border-box',
  flex: 'none',
  width: 'fit-content',
  minWidth: CIRCLE,
  height: CIRCLE,
  margin: AROUND,
  padding: '0 2px 2px',
  border: `2px solid ${vars.color.text}`,
  borderRadius: vars.radius.full,
  background: vars.color.surface,
  fontSize: vars.fontSize[20],
  fontWeight: vars.fontWeight.bold,
  lineHeight: 1.5,
  fontVariantNumeric: 'tabular-nums',
  selectors: { [`${list.horizontal} &`]: { marginInline: 'auto' } },
});
export const number = styleVariants({
  /** Not reached yet: an empty circle. */
  ahead: [numberBase],
  /** Done: a grey circle. The tick beside it says so too. */
  done: [numberBase, { background: vars.color.surfaceSubtle }],
  /** Now: filled, with a ring. Fill, ring and `aria-current` together, never colour alone. */
  current: [
    numberBase,
    {
      background: vars.color.text,
      color: vars.color.surface,
      outline: `2px solid ${vars.color.text}`,
      outlineOffset: 2,
      boxShadow: `0 0 0 2px ${vars.color.surface}`,
      '@media': {
        [forcedColors]: { forcedColorAdjust: 'none', background: 'CanvasText', color: 'Canvas' },
      },
    },
  ],
});

/** On top of the place in the order: what was said about the step. */
export const numberMarked = styleVariants({
  /**
   * Failed: a white circle with the number in the colour of an error, also when it is the current
   * step (red on the dark fill could not be read). The icon and the word under it say so too.
   */
  error: { background: vars.color.surface, color: vars.color.error },
  editing: {},
  /** Left out: a thin dashed circle. */
  skipped: { border: `1px dashed ${vars.color.text}` },
});

/** The icon at the top right of the circle, on white so the line between the steps stops at it. */
const markBase = style({
  position: 'absolute',
  top: -10,
  left: 'calc(50% + 6px)',
  display: 'block',
  borderRadius: vars.radius.full,
  background: vars.color.surface,
});
export const mark = styleVariants({
  done: [markBase, { color: vars.color.textSecondary }],
  error: [markBase, { color: vars.color.error }],
  editing: [markBase, { borderRadius: 0, color: vars.color.text }],
});

/** The word under the circle ("Error", "Editing"), on white, in the room above the title. */
export const markLabel = style({
  position: 'absolute',
  top: 'calc(100% + 8px)',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '4em',
  height: '1.2em',
  background: vars.color.surface,
  fontSize: vars.fontSize[14],
  fontWeight: vars.fontWeight.normal,
  lineHeight: 1.2,
  textAlign: 'center',
  whiteSpace: 'nowrap',
  color: vars.color.text,
});

export const title = style({
  display: 'block',
  fontSize: vars.fontSize[18],
  fontWeight: vars.fontWeight.bold,
  lineHeight: 1.6,
  color: vars.color.textStrong,
  selectors: {
    [`${list.horizontal} &`]: { marginTop: vars.space[24] },
    // In line with the middle of the circle.
    [`${list.vertical} &`]: { padding: `${MIDDLE - 14}px 0` },
  },
});

export const description = style({
  margin: `${vars.space[8]} 0 0`,
  selectors: {
    // Under the title, past the circle and the gap.
    [`${list.vertical} &`]: {
      marginTop: 0,
      paddingLeft: `calc(${CIRCLE + AROUND * 2}px + ${vars.space[16]})`,
    },
  },
});
