import { recipe } from '@vanilla-extract/recipes';
import { focusRing, forcedColors, touch } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { disabled, enabled, text } from '../theme/common.css';

// Both ways of disabling a button look the same: the native `disabled` attribute and `aria-disabled`
// (which `busy` sets, so the button stays focusable).
const off = `&${disabled}`;
const hover = `&:hover${enabled}`;
const active = `&:active${enabled}`;

export const root = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: vars.space[8],
    boxSizing: 'border-box',
    border: '1px solid transparent',
    borderRadius: vars.radius[8],
    fontFamily: vars.font.sans,
    ...text.label,
    // A label too long for its place wraps (as in DADS) instead of pushing the page sideways.
    lineHeight: vars.lineHeight.tight,
    maxWidth: '100%',
    textDecoration: 'none',
    textUnderlineOffset: 3,
    cursor: 'pointer',
    transition: `background-color ${vars.motion.change}, color ${vars.motion.change}, border-color ${vars.motion.change}`,
    ...focusRing, // cannot be switched off by a variant
    selectors: {
      [off]: { cursor: 'default' },
    },
    '@media': {
      [forcedColors]: {
        selectors: {
          [off]: {
            color: 'GrayText',
            borderColor: 'GrayText',
          },
        },
      },
    },
  },
  variants: {
    variant: {
      solid: {
        background: vars.color.key,
        color: vars.color.textOnFill,
        selectors: {
          [hover]: {
            background: vars.color.keyHover,
            textDecoration: 'underline',
          },
          [active]: {
            background: vars.color.keyActive,
          },
          [off]: {
            background: vars.color.disabledFill,
            color: vars.color.disabledText,
          },
        },
      },
      outline: {
        background: vars.color.surface,
        color: vars.color.keyText,
        borderColor: 'currentColor',
        selectors: {
          [hover]: {
            background: vars.color.keyTint,
            color: vars.color.keyHover,
            textDecoration: 'underline',
          },
          [active]: { background: vars.color.keyTintActive, color: vars.color.keyActive },
          [off]: { color: vars.color.disabledOnSurface },
        },
      },
      // DADS: a text button is always underlined, so it reads as something to press without a box.
      text: {
        background: 'transparent',
        color: vars.color.keyText,
        textDecoration: 'underline',
        selectors: {
          [hover]: {
            background: vars.color.keySubtle,
            color: vars.color.keyHover,
            textDecorationThickness: 3,
            textDecorationSkipInk: 'none',
          },
          [active]: { background: vars.color.keySubtleActive, color: vars.color.keyActive },
          [off]: { color: vars.color.disabledOnSurface },
        },
      },
    },
    size: {
      lg: { minHeight: vars.size.control.lg, minWidth: 136, padding: `0 ${vars.space[16]}` },
      md: { minHeight: vars.size.control.md, minWidth: 96, padding: `0 ${vars.space[16]}` },
      // 36px for dense spots such as table rows. On a touch screen it grows to the 44px DADS recommends.
      sm: {
        minHeight: 36,
        minWidth: 80,
        padding: `0 ${vars.space[12]}`,
        borderRadius: vars.radius[6],
        '@media': { [touch]: { minHeight: vars.size.target } },
      },
    },
  },
  defaultVariants: { variant: 'solid', size: 'md' },
});
