import { style, styleVariants } from '@vanilla-extract/css';
import { listReset, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { proportion } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';
import { enter } from '../theme/motion.css';

export const list = style({
  ...listReset,
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[8],
});

/** A white box with the line of a text box: it is a thing, not a state. Never wider than a sidebar. */
const base = style([
  enter.fade,
  {
    display: 'flex',
    alignItems: 'center',
    gap: vars.space[8],
    boxSizing: 'border-box',
    minWidth: 0,
    maxWidth: `min(100%, ${proportion.sidebar})`,
    minHeight: vars.size.control.md,
    padding: `${vars.space[4]} ${vars.space[4]} ${vars.space[4]} ${vars.space[12]}`,
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius[8],
    background: vars.color.surface,
    fontFamily: vars.font.sans,
    color: vars.color.text,
    overflowWrap: 'anywhere',
  },
]);
export const root = styleVariants({
  ready: [base],
  uploading: [base, { borderStyle: 'dashed' }],
  // The icon and the words say it too: not by colour alone.
  error: [base, { borderColor: vars.color.error, color: vars.color.errorText }],
});

export const icon = style({ flex: 'none' });
/** The name above, the size or the state under it. The room at the right is for the button. */
export const words = style({
  display: 'grid',
  minWidth: 0,
  paddingRight: vars.space[8],
});
export const name = style({ ...text.label, color: vars.color.textStrong });
export const link = style([
  name,
  {
    borderRadius: vars.radius[4],
    textDecoration: 'underline',
    textDecorationThickness: 1,
    textUnderlineOffset: 3,
    ...focusRing,
    ':hover': { textDecorationThickness: 3, textDecorationSkipInk: 'none' },
  },
]);
export const detail = style({ ...text.caption, color: 'inherit' });
