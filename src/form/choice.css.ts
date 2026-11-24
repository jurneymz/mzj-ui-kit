import { style, styleVariants, type StyleRule } from '@vanilla-extract/css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { centered, disabled, enabled } from '../theme/common.css';

/**
 * Shared look of Checkbox and Radio.
 * The real <input> is invisible and fills the whole box, so the click and focus area is the DADS size
 * (24 / 32 / 44px). What you see is the `frame` after it, drawn at 75% of the box.
 */

const off = disabled;
const live = enabled;
// Checkbox carries aria-invalid. A radio may not (only its group can), so it uses data-invalid.
const invalid = ':is([aria-invalid="true"], [data-invalid])';

// The label is the click target: the box plus the text, with 8px above and below.
const rootBase = style({
  display: 'inline-flex',
  alignItems: 'flex-start',
  width: 'fit-content',
  maxWidth: '100%',
  padding: `${vars.space[8]} 0`,
  fontFamily: vars.font.sans,
  lineHeight: vars.text.body.lineHeight,
  color: vars.color.text,
  cursor: 'pointer',
  selectors: {
    [`&:has(${off})`]: { cursor: 'default' },
  },
});
export const root = styleVariants({
  sm: [rootBase, { gap: vars.space[4], fontSize: vars.text.body.size }],
  md: [rootBase, { gap: vars.space[8], fontSize: vars.text.body.size }],
  lg: [rootBase, { gap: vars.space[8], fontSize: vars.text.bodyLarge.size }],
});

const boxBase = style({ position: 'relative', flex: 'none' });
export const box = styleVariants({
  sm: [boxBase, { width: 24, height: 24 }],
  md: [boxBase, { width: 32, height: 32 }],
  lg: [boxBase, { width: vars.size.target, height: vars.size.target }],
});

// Pushes the first line of text down so it centres on the box.
export const text = styleVariants({
  sm: { paddingTop: 0 },
  md: { paddingTop: 4 },
  lg: { paddingTop: 8.5 },
});

const inputBase: StyleRule = {
  appearance: 'none',
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  margin: 0,
  border: 0,
  background: 'transparent',
  cursor: 'inherit',
  ...focusRing,
};
export const checkbox = style({ ...inputBase, borderRadius: vars.radius[4] });
export const radio = style({ ...inputBase, borderRadius: vars.radius.full });

const frameBase: StyleRule = {
  position: 'absolute',
  inset: '12.5%',
  boxSizing: 'border-box',
  ...centered,
  border: `2px solid ${vars.color.border}`,
  background: vars.color.surface,
  pointerEvents: 'none',
};

/** Border colour of the frame for each state of the input before it. */
const frameStates = (input: string, filled: boolean): StyleRule => {
  const paint = (color: string) =>
    filled ? { borderColor: color, background: color } : { borderColor: color };
  const on = filled ? ':is(:checked, :indeterminate)' : ':checked';
  return {
    selectors: {
      [`${input}:hover${live} + &`]: { borderColor: vars.color.focusOutline },
      [`${input}${invalid} + &`]: { borderColor: vars.color.error },
      [`${input}${invalid}:hover${live} + &`]: { borderColor: vars.color.errorHover },
      [`${input}${on} + &`]: paint(vars.color.key),
      [`${input}${on}:hover${live} + &`]: paint(vars.color.keyHover),
      [`${input}${invalid}${on} + &`]: paint(vars.color.error),
      [`${input}${invalid}${on}:hover${live} + &`]: paint(vars.color.errorHover),
      [`${input}${off} + &`]: {
        borderColor: vars.color.disabledOnSurface,
        background: vars.color.surfaceSubtle,
      },
      [`${input}${on}${off} + &`]: paint(vars.color.disabledFill),
    },
    '@media': {
      [forcedColors]: {
        forcedColorAdjust: 'none',
        borderColor: 'ButtonText',
        background: 'Canvas',
        selectors: {
          [`${input}${on} + &`]: filled
            ? { borderColor: 'Highlight', background: 'Highlight' }
            : { borderColor: 'Highlight' },
          [`${input}${off} + &`]: { borderColor: 'GrayText', background: 'Canvas' },
          [`${input}${on}${off} + &`]: filled
            ? { borderColor: 'GrayText', background: 'GrayText' }
            : { borderColor: 'GrayText' },
        },
      },
    },
  };
};

export const checkboxFrame = style([frameBase, { borderRadius: 2 }, frameStates(checkbox, true)]);
export const radioFrame = style([
  frameBase,
  { borderRadius: vars.radius.full },
  frameStates(radio, false),
]);

/* Checkbox marks: the Check icon, or the Remove icon (a dash) for "some selected". */

// Both icons fill the box and overlap; only the one matching the input's state is visible.
const markBase: StyleRule = {
  gridArea: '1 / 1',
  width: '100%',
  height: '100%',
  color: vars.color.textOnFill,
  opacity: 0,
  '@media': { [forcedColors]: { color: 'HighlightText' } },
};
export const check = style({
  ...markBase,
  selectors: { [`${checkbox}:checked:not(:indeterminate) + ${checkboxFrame} &`]: { opacity: 1 } },
});
export const dash = style({
  ...markBase,
  selectors: { [`${checkbox}:indeterminate + ${checkboxFrame} &`]: { opacity: 1 } },
});

/* Radio mark: a dot. */

export const dot = style({
  width: '60%',
  height: '60%',
  borderRadius: vars.radius.full,
  background: vars.color.key,
  opacity: 0,
  selectors: {
    [`${radio}:checked + ${radioFrame} &`]: { opacity: 1 },
    [`${radio}:checked:hover${live} + ${radioFrame} &`]: { background: vars.color.keyHover },
    [`${radio}${invalid}:checked + ${radioFrame} &`]: { background: vars.color.error },
    [`${radio}:checked${off} + ${radioFrame} &`]: { background: vars.color.disabledFill },
  },
  '@media': {
    [forcedColors]: {
      background: 'Highlight',
      selectors: { [`${radio}:checked${off} + ${radioFrame} &`]: { background: 'GrayText' } },
    },
  },
});
