import { style, styleVariants } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { focusRing, forcedColors, touch } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';
import { disabled, enabled, text } from '../theme/common.css';

const off = `&${disabled}`;
// A read-only field does not react to hover either.
const live = `${enabled}:not([readonly])`;

/** Shared look of Input, Textarea and Select. */
export const control = recipe({
  base: {
    boxSizing: 'border-box',
    display: 'block',
    width: '100%',
    maxWidth: '100%',
    margin: 0,
    padding: `0 ${vars.space[16]}`,
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius[8],
    background: vars.color.surface,
    color: vars.color.text,
    fontFamily: vars.font.sans,
    ...text.body,
    ...focusRing,
    selectors: {
      [`&:hover${live}`]: { borderColor: vars.color.focusOutline },
      '&[aria-invalid="true"]': { borderColor: vars.color.error },
      [`&[aria-invalid="true"]:hover${live}`]: { borderColor: vars.color.errorHover },
      // Read-only: can be focused and copied, cannot be edited. Dashed so it is not told apart by colour alone.
      '&[readonly]': { borderStyle: 'dashed' },
      [off]: {
        borderStyle: 'solid',
        borderColor: vars.color.disabledOnSurface,
        background: vars.color.surfaceSubtle,
        color: vars.color.textDisabled,
        cursor: 'default',
      },
    },
    '@media': {
      [forcedColors]: {
        selectors: { [off]: { borderColor: 'GrayText', color: 'GrayText' } },
      },
    },
  },
  variants: {
    size: {
      lg: { minHeight: vars.size.control.lg },
      md: { minHeight: vars.size.control.md },
      // Grows to the 44px touch minimum on a touch screen.
      sm: {
        minHeight: vars.size.control.sm,
        '@media': { [touch]: { minHeight: vars.size.target } },
      },
    },
  },
  defaultVariants: { size: 'md' },
});

const textareaBase = style({
  paddingTop: vars.space[12],
  paddingBottom: vars.space[12],
});
export const textarea = styleVariants({
  /** Fixed height: the size is chosen by the designer with `size` or `rows`. */
  fixed: [textareaBase, { resize: 'none' }],
  /** The user can drag the corner to make it taller. */
  resizable: [textareaBase, { resize: 'vertical' }],
});

export const selectWrap = style({ position: 'relative', minWidth: 0 });
export const select = style({
  appearance: 'none',
  paddingRight: 48,
  textOverflow: 'ellipsis',
  cursor: 'pointer',
});
export const selectArrow = style({
  position: 'absolute',
  top: '50%',
  right: vars.space[16],
  transform: 'translateY(-50%)',
  pointerEvents: 'none',
  color: vars.color.text,
  selectors: {
    [`${select}:disabled + &`]: { color: vars.color.textDisabled },
  },
  '@media': {
    [forcedColors]: {
      color: 'ButtonText',
      selectors: { [`${select}:disabled + &`]: { color: 'GrayText' } },
    },
  },
});
