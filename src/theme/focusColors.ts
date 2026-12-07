/**
 * The colours of the focus indicator. Any of them left out stays as it is around: the key colour,
 * unless something further out has set it.
 */
export interface FocusColor {
  /** The line round what has the focus. It must stand out from what is around it by 3:1 or more. */
  outline?: string;
  /** The thin ring between the line and what has the focus. Usually the colour of the page. */
  ring?: string;
  /** The ground behind a focused link or line of text. */
  fill?: string;
}

/** Ready-made focus colours. */
export const focusColors = {
  /** The DADS indicator: a black line with yellow. */
  dads: { outline: '#000000', ring: '#ffd43d', fill: '#ffd43d' },
} satisfies Record<string, FocusColor>;

/** The CSS variables that carry the focus colours, by name. Only the ones that are given. */
export function focusColorVariables(color: FocusColor): Record<string, string> {
  const variables: Record<string, string> = {};
  if (color.outline) variables['--mzj-focus-outline'] = color.outline;
  if (color.ring) variables['--mzj-focus-ring'] = color.ring;
  if (color.fill) variables['--mzj-focus-fill'] = color.fill;
  return variables;
}
