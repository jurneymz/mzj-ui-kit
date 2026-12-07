// With their extensions: the unit test runs this file in Node, which wants to be told.
import { createKeyColor } from './createKeyColor.ts';
import type { FocusColor } from './focusColors.ts';

/** The ring between the line and what has the focus: the colour of the page. */
const PAGE = '#ffffff';

/**
 * The three focus colours from one colour of your choice, the way `createKeyColor` makes a key
 * colour from one:
 *
 * - `outline` is your colour, made darker as far as it takes to stand out from white and from
 *   its own pale tint (4.5:1, more than the 3:1 a focus indicator needs). A dark colour hardly
 *   changes; a pale one keeps its hue and becomes dark.
 * - `ring` is white, between the line and what has the focus.
 * - `fill` is a pale tint of the same hue, for the ground behind focused text.
 *
 * @param color "#rgb" or "#rrggbb".
 */
export function createFocusColor(color: string): FocusColor {
  const shades = createKeyColor(color);
  return { outline: shades.fill, ring: PAGE, fill: shades.subtle };
}
