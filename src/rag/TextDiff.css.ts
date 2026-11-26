import { style } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { forcedColors } from '../theme/focus.css';
import { vars } from '../theme/tokens.css';

/**
 * Marked up the way a Japanese office document shows a revision (見え消し): what is taken out stays
 * readable under a red line, what is put in is underlined. No coloured boxes.
 */
export const root = style({
  margin: 0,
  fontFamily: vars.font.sans,
  ...text.body,
  lineHeight: vars.lineHeight.loose,
  color: vars.color.text,
  overflowWrap: 'anywhere',
  whiteSpace: 'pre-wrap',
});

/** Taken out: red, with a line through it. */
export const removed = style({
  color: vars.color.errorText,
  textDecoration: 'line-through',
  '@media': { [forcedColors]: { color: 'GrayText' } },
});

/** Put in: bold and underlined, in the colour of the text around it. */
export const added = style({
  fontWeight: vars.fontWeight.bold,
  textDecoration: 'underline',
  textDecorationThickness: 2,
  textUnderlineOffset: 3,
  // Straight after removed text, a small gap keeps the two from reading as one word.
  selectors: { [`${removed} + &`]: { marginLeft: vars.space[4] } },
});
