import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import type { KeyColor } from './keyColors';
import { vars } from './tokens.css';

export interface KeyColorScopeProps extends Omit<ComponentPropsWithoutRef<'div'>, 'color'> {
  /** The six colours to use inside. Start from a preset in `keyColors` or write your own. */
  color: KeyColor;
}

/** "var(--mzj-color-key)" -> "--mzj-color-key" */
const nameOf = (reference: string) => reference.slice(4, -1);

/**
 * Changes the key colour for everything inside it, at run time.
 * Use it around the whole app to re-brand, or around one section to show two brands on a page.
 * Your colours must keep 4.5:1 contrast: `fill` and `text` against white, and `text` against `subtle`.
 */
export function KeyColorScope({ color, style, children, ...rest }: KeyColorScopeProps) {
  const overrides = {
    [nameOf(vars.color.key)]: color.fill,
    [nameOf(vars.color.keyHover)]: color.fillHover,
    [nameOf(vars.color.keyActive)]: color.fillActive,
    [nameOf(vars.color.keyText)]: color.text,
    [nameOf(vars.color.keySubtle)]: color.subtle,
    [nameOf(vars.color.keySubtleActive)]: color.subtleActive,
  } as CSSProperties;

  return (
    <div style={{ ...overrides, ...style }} {...rest}>
      {children}
    </div>
  );
}
