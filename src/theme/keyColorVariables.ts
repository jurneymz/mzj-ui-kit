import type { KeyColor } from './keyColors';
import { vars } from './tokens.css';

/** "var(--mzj-color-key)" -> "--mzj-color-key" */
const nameOf = (reference: string) => reference.slice(4, -1);

/** The CSS variables that carry a key colour, by name: `{ '--mzj-color-key': '#0031d8', ... }`. */
export function keyColorVariables(color: KeyColor): Record<string, string> {
  return {
    [nameOf(vars.color.key)]: color.fill,
    [nameOf(vars.color.keyHover)]: color.fillHover,
    [nameOf(vars.color.keyActive)]: color.fillActive,
    [nameOf(vars.color.keyText)]: color.text,
    [nameOf(vars.color.keySubtle)]: color.subtle,
    [nameOf(vars.color.keySubtleActive)]: color.subtleActive,
    [nameOf(vars.color.keyTint)]: color.tint,
    [nameOf(vars.color.keyTintActive)]: color.tintActive,
  };
}
