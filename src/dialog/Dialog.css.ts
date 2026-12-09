import { globalStyle, style } from '@vanilla-extract/css';
import { proportion } from '@/theme/layout.css';
import { vars } from '@/theme/tokens.css';
import { stack, text } from '@/theme/common.css';
import { entering } from '@/theme/motion.css';

export const root = style({
  boxSizing: 'border-box',
  width: `min(100vw - 32px, ${proportion.narrow})`,
  maxHeight: 'calc(100dvh - 32px)',
  padding: vars.space[8],
  border: '1px solid transparent', // becomes a visible edge in forced-colour modes
  borderRadius: vars.radius[24],
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: vars.elevation[8],
  fontFamily: vars.font.sans,
  ...text.body,
  overflow: 'auto',
  selectors: { '&::backdrop': { background: vars.color.overlay } },
});

/**
 * On a dialog the app has opened: it grows into place and the page dims. A dialog that is open
 * when the page opens is simply there.
 */
export const opened = style({});
globalStyle(`${opened}[open]`, entering.grow);
globalStyle(`${opened}::backdrop`, entering.fade);

export const body = style({ position: 'relative' });
export const close = style({
  position: 'absolute',
  top: vars.space[8],
  right: vars.space[8],
  zIndex: 1,
});
export const title = style({
  margin: 0,
  ...text.title,
  color: vars.color.textStrong,
});
export const description = style({
  margin: `${vars.space[4]} 0 0`,
  ...text.body,
  lineHeight: vars.lineHeight.loose,
  color: vars.color.textSecondary,
});

/** The title and its sentence, at the top. Beside a close button it leaves the corner free. */
export const header = style({ padding: `${vars.space[16]} ${vars.space[16]} ${vars.space[8]}` });
globalStyle(`${close} ~ ${header}`, { paddingRight: 56 });
/** What is in the dialog: fields, a summary. One under the other, 16px apart. */
export const content = style({
  ...stack(vars.space[16]),
  padding: `${vars.space[8]} ${vars.space[16]}`,
});
/** The buttons, at the bottom right: the main one last. */
export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  gap: vars.space[8],
  padding: vars.space[16],
});

// The page behind an open dialog does not scroll.
globalStyle(':root:has(dialog[open])', { overflow: 'hidden' });
