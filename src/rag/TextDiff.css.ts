import { style, styleVariants } from '@vanilla-extract/css';
import { text } from '../theme/common.css';
import { forcedColors, reducedMotion } from '../theme/focus.css';
import { changeAnimation, leaveAnimation, markColor, markLine } from '../theme/motion.css';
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

/*
 * Once the change is decided the text settles: the side that lost goes out of the sentence, the
 * side that won loses its mark and reads as plain text. With `moving` the eye can follow it.
 */
const still = { '@media': { [reducedMotion]: { animation: 'none' } } };

/** Out of the sentence: not shown, not read, not copied. */
export const gone = style({ display: 'none' });
/**
 * On its way out, with its mark still on it: it shrinks away, and `LeavingRun` takes it out of
 * the page when that has ended. It cannot be selected meanwhile, so it is never copied.
 */
const shrinking = style({
  userSelect: 'none',
  animation: leaveAnimation.shrink,
  '@media': { [reducedMotion]: { display: 'none', animation: 'none' } },
});
export const going = styleVariants({
  removed: [removed, shrinking],
  added: [added, shrinking],
});

/** Plain text now. The line is still there in no colour, so it can fade instead of vanishing. */
const keptBase = style({ textDecorationColor: 'transparent' });
const keptRemoved = style([
  keptBase,
  {
    textDecorationLine: 'line-through',
    vars: { [markColor]: vars.color.errorText, [markLine]: vars.color.errorText },
  },
]);
const keptAdded = style([
  keptBase,
  { textDecorationLine: 'underline', textDecorationThickness: 2, textUnderlineOffset: 3 },
]);
const fading = style({ animation: changeAnimation.unmark, ...still });
export const kept = styleVariants({
  removed: [keptRemoved],
  added: [keptAdded],
});
export const keeping = styleVariants({
  removed: [keptRemoved, fading],
  added: [keptAdded, fading],
});
