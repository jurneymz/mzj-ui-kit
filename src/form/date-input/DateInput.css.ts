import { style, styleVariants } from '@vanilla-extract/css';
import { focusRing, forcedColors } from '../../theme/focus.css';
import { vars } from '../../theme/tokens.css';

/** Sizes and states follow the DADS React example (SeparatedDatePicker). */
const base = style({
  display: 'inline-flex',
  gap: vars.space[16],
  // Room for the small labels, which sit on the top edge of the boxes.
  paddingTop: vars.space[12],
  fontFamily: vars.font.sans,
  color: vars.color.textStrong,
});
export const root = styleVariants({
  sm: [base, { height: vars.size.control.sm }],
  md: [base, { height: vars.size.control.md }],
  lg: [base, { height: vars.size.control.lg }],
});

export const part = style({ position: 'relative', display: 'block', height: '100%' });

/** "Year" / 年: centred on the top edge of the box, on a white patch that interrupts the border. */
export const partLabel = style({
  position: 'absolute',
  top: 0,
  left: '50%',
  transform: 'translate(-50%, -50%)',
  padding: `0 ${vars.space[4]}`,
  background: vars.color.surface,
  fontSize: vars.fontSize[16],
  lineHeight: 1,
  whiteSpace: 'nowrap',
  selectors: { '&:has(+ :disabled)': { color: vars.color.textDisabled } },
});

const boxBase = style({
  boxSizing: 'border-box',
  height: '100%',
  padding: 0,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  font: 'inherit',
  fontSize: vars.fontSize[16],
  color: vars.color.text,
  textAlign: 'center',
  ...focusRing,
  selectors: {
    '&:hover:enabled:not([readonly])': { borderColor: vars.color.focusOutline },
    '&[aria-invalid="true"]': { borderColor: vars.color.error },
    '&[aria-invalid="true"]:hover:enabled:not([readonly])': { borderColor: vars.color.errorHover },
    // Read-only: dashed, so it is not told apart by colour alone.
    '&[readonly]': { borderStyle: 'dashed' },
    '&:disabled': {
      borderStyle: 'solid',
      borderColor: vars.color.disabledOnSurface,
      background: vars.color.surfaceSubtle,
      color: vars.color.textDisabled,
    },
  },
  '@media': {
    [forcedColors]: { selectors: { '&:disabled': { borderColor: 'GrayText', color: 'GrayText' } } },
  },
});
export const box = styleVariants({
  /** Four digits. */
  wide: [boxBase, { width: 72 }],
  /** Two digits. */
  narrow: [boxBase, { width: 56 }],
});
