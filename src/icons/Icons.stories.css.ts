import { style } from '@vanilla-extract/css';
import { listReset, stack, text } from '../theme/common.css';
import { focusRing } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/** Styles of the icon gallery. Storybook only. */

export const page = style({
  ...stack(vars.space[24]),
  fontFamily: vars.font.sans,
  color: vars.color.text,
});

export const searchLabel = style({ ...stack(vars.space[8]), maxWidth: 320, ...text.label });
export const search = style({
  height: 48,
  padding: `0 ${vars.space[16]}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius[8],
  background: vars.color.surface,
  font: 'inherit',
  fontWeight: vars.text.body.weight,
  color: 'inherit',
  ...focusRing,
});
export const count = style({ margin: 0, ...text.caption, color: vars.color.textSecondary });

export const groupTitle = style({ margin: 0, ...text.labelLarge });
export const groupNote = style({
  margin: `${vars.space[4]} 0 ${vars.space[12]}`,
  ...text.caption,
  color: vars.color.textSecondary,
});

export const grid = style({
  ...listReset,
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(176px, 1fr))',
  gap: vars.space[8],
});
export const tile = style({
  ...stack(vars.space[8]),
  justifyItems: 'center',
  padding: `${vars.space[16]} ${vars.space[4]} ${vars.space[12]}`,
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: vars.radius[8],
});
export const name = style({
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size,
  overflowWrap: 'anywhere',
  textAlign: 'center',
});
