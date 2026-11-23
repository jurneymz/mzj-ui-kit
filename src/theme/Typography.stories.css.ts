import { style } from '@vanilla-extract/css';
import { listReset, stack } from './common.css';
import { vars } from './tokens.css';

/** Styles of the typography page. Storybook only. The samples themselves are styled inline: each one shows a different token. */

export const page = style({
  ...stack(vars.space[40]),
  maxWidth: 960,
  fontFamily: vars.font.sans,
  lineHeight: vars.lineHeight.base,
  color: vars.color.text,
});
export const section = style({ ...stack(vars.space[12]) });
export const heading = style({
  margin: 0,
  fontSize: vars.text.title.size,
  fontWeight: vars.text.title.weight,
});
export const note = style({
  margin: 0,
  fontSize: vars.text.caption.size,
  color: vars.color.textSecondary,
});
export const noteBlock = style([note, { display: 'block' }]);
export const token = style({
  fontFamily: vars.font.mono,
  fontSize: vars.text.caption.size,
  overflowWrap: 'anywhere',
});
export const list = style({ ...listReset });
// Token name on the left, sample on the right. On a narrow screen the sample drops under the name.
export const row = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
  alignItems: 'baseline',
  columnGap: vars.space[24],
  rowGap: vars.space[4],
  padding: `${vars.space[12]} 0`,
  borderTop: `1px solid ${vars.color.borderSubtle}`,
  overflowWrap: 'anywhere',
});
export const block = style({ display: 'block' });
export const familySample = style({ display: 'block', fontSize: vars.fontSize[24] });
export const weightNormal = style({
  fontSize: vars.fontSize[18],
  fontWeight: vars.fontWeight.normal,
});
export const weightBold = style({ fontSize: vars.fontSize[18], fontWeight: vars.fontWeight.bold });
export const monoSample = style([familySample, { fontFamily: vars.font.mono }]);
