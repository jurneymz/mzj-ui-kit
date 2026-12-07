import { globalStyle, style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { vars } from '../theme/tokens.css';
import { focus } from '../theme/focus.css';

export const root = style({
  fontFamily: vars.font.sans,
  ...text.body,
  lineHeight: vars.lineHeight.loose,
  color: vars.color.text,
  overflowWrap: 'anywhere',
  // Inside a message (which keeps typed line breaks and sizes its pieces to their content),
  // prose flows normally and takes the full width.
  whiteSpace: 'normal',
  justifySelf: 'stretch',
});

/** Styles for a tag inside the prose. `:where` keeps them easy to override with a class of your own. */
const inside = (selector: string, rule: Parameters<typeof globalStyle>[1]) =>
  globalStyle(`${root} :where(${selector})`, rule);

// Space between blocks: one size, above every block but the first.
inside('*', { margin: 0 });
inside('* + :is(p, ul, ol, blockquote, table, pre, hr, figure)', { marginTop: vars.space[16] });
inside('* + :is(h1, h2, h3, h4)', { marginTop: vars.space[32] });

inside('h1, h2, h3, h4', { color: vars.color.textStrong, lineHeight: vars.lineHeight.tight });
inside('h1', { fontSize: vars.text.headingLarge.size });
inside('h2', { fontSize: vars.text.headingMedium.size });
inside('h3', { fontSize: vars.text.title.size });
inside('h4', { fontSize: vars.text.label.size });

inside('ul, ol', { paddingLeft: '1.5em' });
// Set outright, so a list reads the same when the prose itself sits inside another list.
inside('ul', { listStyleType: 'disc' });
inside('ol', { listStyleType: 'decimal' });
inside('li + li', { marginTop: vars.space[4] });
inside('li > :is(ul, ol)', { marginTop: vars.space[4] });

// The DADS link: underlined, a thicker underline on hover, another colour once visited.
inside('a', {
  color: vars.color.keyHover,
  textDecoration: 'underline',
  textDecorationThickness: 1,
  textUnderlineOffset: 3,
  borderRadius: vars.radius[4],
});
// The state sits outside `:where()`: the build step that limits hover to devices that can hover
// cannot read a `:hover` inside it.
globalStyle(`${root} :where(a):hover`, {
  textDecorationThickness: 3,
  textDecorationSkipInk: 'none',
});
globalStyle(`${root} :where(a):focus-visible`, {
  outline: `4px solid ${focus.outline}`,
  outlineOffset: 2,
  background: focus.fill,
  boxShadow: `0 0 0 2px ${focus.ring}`,
});

inside('strong, b', { fontWeight: vars.fontWeight.bold });

// A word of code in a sentence. Blocks of code are `CodeBlock`.
inside('code', {
  padding: '0 4px',
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: vars.radius[4],
  background: vars.color.surfaceSubtle,
  fontFamily: vars.font.mono,
  fontSize: '0.9375em',
});

// The DADS blockquote: a thick grey line at the left.
inside('blockquote', {
  padding: `${vars.space[8]} ${vars.space[16]} ${vars.space[8]} ${vars.space[24]}`,
  borderLeft: `8px solid ${vars.color.textPlaceholder}`,
});

// The DADS table: a grey band for the header with a black line under it, a line under each row.
inside('table', { width: '100%', borderCollapse: 'collapse' });
inside('th, td', {
  padding: `${vars.space[12]} ${vars.space[16]}`,
  borderBottom: `1px solid ${vars.color.divider}`,
  textAlign: 'left',
  verticalAlign: 'top',
});
inside('thead th', {
  borderBottomColor: vars.color.lineStrong,
  background: vars.color.track,
  fontWeight: vars.fontWeight.bold,
});

inside('hr', { height: 0, border: 0, borderTop: `1px solid ${vars.color.divider}` });
inside('img', { maxWidth: '100%', height: 'auto' });
