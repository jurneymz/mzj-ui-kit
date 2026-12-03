import { style } from '@vanilla-extract/css';

/** Reads as part of the sentence. The dotted line says "there is more here". */
export const word = style({
  textDecoration: 'underline dotted',
  textUnderlineOffset: 3,
});
