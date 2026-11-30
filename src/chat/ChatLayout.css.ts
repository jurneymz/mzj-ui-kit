import { fallbackVar, globalStyle, style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { pageBottom, pageTop, proportion, stickyTop } from '../theme/layout.css';
import { vars } from '../theme/tokens.css';
import { log } from './Message.css';

/** What is above and below the column inside `AppShell`: the header band and the room around the page. */
const taken = `${fallbackVar(stickyTop, '0px')} - ${fallbackVar(pageTop, '0px')} - ${fallbackVar(pageBottom, '0px')}`;

/**
 * One column in the middle of the page, as wide as the reading column and as tall as the window:
 * the title at the top, the composer at the bottom, and the messages between them, which scroll.
 * Everything in it shares the same left and right edge.
 */
export const root = style({
  display: 'grid',
  gridTemplateRows: 'auto minmax(0, 1fr) auto',
  gap: vars.space[16],
  boxSizing: 'border-box',
  width: '100%',
  maxWidth: proportion.column,
  height: `calc(100dvh - ${taken})`,
  margin: '0 auto',
  fontFamily: vars.font.sans,
  color: vars.color.text,
});
export const title = style({ margin: 0, ...text.headingMedium, color: vars.color.textStrong });

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[16],
  minHeight: 0,
});
// The list takes the room that is left and scrolls. Its own padding (room for the focus ring and
// the scrollbar) is pulled outward, so the messages line up with the title and the composer.
globalStyle(`${body} > ${log}`, {
  flex: 1,
  marginInline: `calc(-1 * ${vars.space[16]})`,
});
