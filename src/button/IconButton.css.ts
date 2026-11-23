import { style, styleVariants } from '@vanilla-extract/css';
import { focusRing, forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

const base = style({
  display: 'inline-grid',
  placeItems: 'center',
  width: 44, // DADS minimum target size
  height: 44,
  flex: 'none',
  padding: 0,
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius.full,
  cursor: 'pointer',
  transition: `background-color ${vars.motion.fast}`,
  ...focusRing,
});

export const iconButton = styleVariants({
  /** Dark circle. Stands out on its own: the close button of a dialog, a button over an image. */
  solid: [
    base,
    {
      background: vars.color.text,
      color: vars.color.textOnFill,
      selectors: {
        '&:hover': { background: vars.color.textStrong },
        // Pressed: the only feedback a touch screen gives.
        '&:active': { background: vars.color.focusOutline },
      },
    },
  ],
  /** No fill until hovered. Sits beside text without competing with it: rows of a list, toolbars. */
  ghost: [
    base,
    {
      background: 'transparent',
      color: vars.color.text,
      selectors: {
        '&:hover': { background: vars.color.surfaceHover, borderColor: vars.color.border },
        '&:active': { background: vars.color.track },
      },
      '@media': { [forcedColors]: { borderColor: 'ButtonText' } },
    },
  ],
});
