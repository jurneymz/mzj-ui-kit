import { createKeyColor, isHexColor } from '../theme/createKeyColor';
import { keyColors, type KeyColor, type KeyColorName } from '../theme/keyColors';
import { keyColorVariables } from '../theme/keyColorVariables';

/** The toolbar value, a preset name or a picked "#rrggbb", as the eight key colours. */
export function resolveKeyColor(chosen: string): KeyColor {
  if (isHexColor(chosen)) return createKeyColor(chosen);
  return keyColors[chosen as KeyColorName] ?? keyColors.blue;
}

/**
 * Sets the key colour of the whole preview page by writing the CSS variables on <html>.
 * Nothing is re-rendered: the browser repaints with the new values.
 */
export function paintKeyColor(chosen: string) {
  const variables = keyColorVariables(resolveKeyColor(chosen));
  for (const [name, value] of Object.entries(variables)) {
    document.documentElement.style.setProperty(name, value);
  }
}
