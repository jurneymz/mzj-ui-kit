import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, row, stack, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

export const root = style({ ...listReset, ...stack(vars.space[4]), fontFamily: vars.font.sans });

const base = style({
  ...row(vars.space[12]),
  minHeight: vars.size.target,
  padding: `${vars.space[8]} ${vars.space[12]}`,
  borderRadius: vars.radius[8],
  ...text.body,
  textDecoration: 'none',
  ...focusRing,
});

export const item = styleVariants({
  other: [
    base,
    {
      color: vars.color.text,
      ':hover': { background: vars.color.surfaceHover, textDecoration: 'underline' },
    },
  ],
  // The current page is marked by fill, colour and weight together, never by colour alone.
  current: [
    base,
    {
      background: vars.color.keySubtle,
      color: vars.color.keyText,
      fontWeight: vars.fontWeight.bold,
    },
  ],
});
export const label = style({ flex: 1, minWidth: 0, overflowWrap: 'anywhere' });
