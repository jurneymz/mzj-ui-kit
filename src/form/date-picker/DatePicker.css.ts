import { style, styleVariants } from '@vanilla-extract/css';
import { row, stack, text } from '../../theme/common.css';
import { focusRing } from '../../theme/focus.css';
import { vars } from '../../theme/tokens.css';
import { enter } from '../../theme/motion.css';

/** Holds the field and the calendar that opens under it. */
export const root = style({ position: 'relative', width: 'fit-content', maxWidth: '100%' });

/** The boxes and the calendar button on one line, bottoms aligned. They wrap on a narrow screen. */
export const field = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: vars.space[16],
});

/** One end of a range: "Start" or "End" above its three boxes. */
export const end = style({ ...stack(vars.space[4]) });
export const endLabel = style({
  fontFamily: vars.font.sans,
  ...text.caption,
  color: vars.color.textSecondary,
});

/**
 * The DADS calendar button (SeparatedDatePickerCalendarButton): as tall as the boxes beside it,
 * outlined in the key colour. The border thickens on hover.
 */
export const button = style({
  ...row(vars.space[4]),
  justifyContent: 'center',
  boxSizing: 'border-box',
  // The boxes are this tall; their small labels add the 12px above that the button does not have.
  height: vars.size.control.md,
  padding: `0 ${vars.space[12]}`,
  border: `1px solid ${vars.color.keyText}`,
  borderRadius: vars.radius[6],
  background: vars.color.surface,
  color: vars.color.keyText,
  cursor: 'pointer',
  ...focusRing,
  selectors: {
    '&:hover:enabled': { borderWidth: 3, padding: `0 10px` },
    '&:disabled': {
      borderColor: vars.color.disabledOnSurface,
      color: vars.color.disabledOnSurface,
      cursor: 'default',
    },
  },
});
export const arrow = styleVariants({
  down: {},
  up: { transform: 'rotate(180deg)' },
});

/** Under the field, at its left edge. On a narrow screen it never runs past the right edge. */
export const popover = style([
  enter.drop,
  {
    position: 'absolute',
    zIndex: 10,
    top: `calc(100% + ${vars.space[8]})`,
    left: 0,
    maxWidth: 'calc(100vw - 32px)',
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius[8],
    background: vars.color.surface,
    boxShadow: vars.elevation[4],
    overflow: 'hidden',
  },
]);
