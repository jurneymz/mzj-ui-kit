import { recipe } from '@vanilla-extract/recipes';
import { focusRing, forcedColors, touch } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { text } from '../theme/common.css';

// Both ways of disabling a button look the same: the native `disabled` attribute and `aria-disabled`
// (which `busy` sets, so the button stays focusable).
const off = '&:is(:disabled, [aria-disabled="true"])';
const hover = '&:hover:not(:disabled, [aria-disabled="true"])';
const active = '&:active:not(:disabled, [aria-disabled="true"])';

export const button = recipe({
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
    lineHeight: 1,
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: `background-color ${vars.motion.fast}, color ${vars.motion.fast}, border-color ${vars.motion.fast}`,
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
            background: vars.color.keySubtle,
            textDecoration: 'underline',
          },
          [active]: { background: vars.color.keySubtleActive },
          [off]: { color: vars.color.disabledOnSurface },
        },
      },
      text: {
        background: 'transparent',
        color: vars.color.keyText,
        selectors: {
          [hover]: {
            background: vars.color.keySubtle,
            textDecoration: 'underline',
          },
          [active]: { background: vars.color.keySubtleActive },
          [off]: { color: vars.color.disabledOnSurface },
        },
      },
    },
    size: {
      lg: { minHeight: 56, minWidth: 136, padding: `0 ${vars.space[16]}` },
      md: { minHeight: 48, minWidth: 96, padding: `0 ${vars.space[16]}` },
      // 36px for dense spots such as table rows. On a touch screen it grows to the 44px DADS recommends.
      sm: {
        minHeight: 36,
        minWidth: 80,
        padding: `0 ${vars.space[12]}`,
        borderRadius: vars.radius[6],
        '@media': { [touch]: { minHeight: 44 } },
      },
    },
  },
  defaultVariants: { variant: 'solid', size: 'md' },
});
