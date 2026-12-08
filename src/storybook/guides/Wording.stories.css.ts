import { style, styleVariants } from '@vanilla-extract/css';
import { stack, text } from '../../theme/common.css';
import { focusRing } from '../../theme/focus.css';
import { vars } from '../../theme/tokens.css';

/** Styles of the wording guide. Storybook only. */

export const page = style({
  ...stack(vars.space[32]),
  maxWidth: 760,
  fontFamily: vars.font.sans,
  ...text.body,
  color: vars.color.text,
});
export const paragraph = style({ margin: 0 });
export const link = style({
  color: vars.color.keyText,
  textUnderlineOffset: 3,
  ...focusRing,
});

export const rule = style({ ...stack(vars.space[8]) });
export const title = style({ margin: 0, ...text.title });
export const examples = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
  gap: vars.space[16],
});

const labelBase = style({ margin: `0 0 ${vars.space[4]}`, ...text.labelSmall });
export const label = styleVariants({
  good: [labelBase, { color: vars.color.successText }],
  bad: [labelBase, { color: vars.color.errorText }],
});
export const list = style({ ...stack(vars.space[4]), margin: 0, paddingLeft: 20 });
