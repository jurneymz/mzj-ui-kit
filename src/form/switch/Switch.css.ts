import { style } from '@vanilla-extract/css';
import { row, text } from '../../theme/common.css';
import { focusRing, forcedColors } from '../../theme/focus.css';
import { vars } from '../../theme/tokens.css';

/** Sizes and states follow the DADS React example (Switch.tsx, SwitchOnOff). */
const on = '[aria-checked="true"]';

export const root = style({
  ...row(vars.space[8]),
  display: 'inline-flex',
  width: 'fit-content',
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
  cursor: 'pointer',
  selectors: { '&:has(:disabled)': { color: vars.color.textDisabled, cursor: 'default' } },
});
export const label = style({ cursor: 'inherit' });

export const button = style({
  position: 'relative',
  flex: 'none',
  padding: 0,
  border: 'none',
  borderRadius: vars.radius.full,
  background: 'none',
  cursor: 'inherit',
  ...focusRing,
  // The track is 36px tall; this makes the area that takes the press 44px.
  '::before': { content: '', position: 'absolute', inset: '-4px 0' },
});

export const track = style({
  display: 'block',
  boxSizing: 'border-box',
  width: 56,
  padding: vars.space[4],
  border: `2px solid ${vars.color.border}`,
  borderRadius: vars.radius.full,
  background: vars.color.surface,
  selectors: {
    [`${button}${on} &`]: { borderColor: vars.color.key, background: vars.color.keySubtle },
    // A grey halo shows the switch reacts: wider while pressed.
    [`${button}:hover:enabled &`]: {
      borderColor: vars.color.focusOutline,
      boxShadow: `0 0 0 4px ${vars.color.divider}`,
    },
    [`${button}${on}:hover:enabled &`]: { borderColor: vars.color.keyHover },
    [`${button}:active:enabled &`]: { boxShadow: `0 0 0 6px ${vars.color.border}` },
    [`${button}:disabled &`]: {
      borderColor: vars.color.disabledOnSurface,
      background: vars.color.surfaceSubtle,
    },
  },
  '@media': {
    [forcedColors]: {
      borderColor: 'ButtonText',
      selectors: {
        [`${button}${on} &`]: { borderColor: 'Highlight' },
        [`${button}:disabled &`]: { borderColor: 'GrayText' },
      },
    },
  },
});

export const thumb = style({
  display: 'block',
  width: vars.size.icon.md,
  height: vars.size.icon.md,
  borderRadius: vars.radius.full,
  background: vars.color.text,
  color: vars.color.textOnFill,
  selectors: {
    [`${button}${on} &`]: { marginLeft: 'auto', background: vars.color.key },
    [`${button}:hover:enabled &`]: { background: vars.color.focusOutline },
    [`${button}${on}:hover:enabled &`]: { background: vars.color.keyHover },
    [`${button}:disabled &`]: { background: vars.color.disabledFill },
  },
  '@media': {
    [forcedColors]: {
      background: 'ButtonText',
      selectors: {
        [`${button}${on} &`]: { background: 'Highlight' },
        [`${button}:disabled &`]: { background: 'GrayText' },
      },
    },
  },
});

/** The tick on the thumb: on means on by shape, not by colour alone. */
export const check = style({
  display: 'none',
  selectors: { [`${button}${on} &`]: { display: 'block' } },
});
