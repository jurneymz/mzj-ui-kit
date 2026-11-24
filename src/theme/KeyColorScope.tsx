import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import type { KeyColor } from './keyColors';
import { keyColorVariables } from './keyColorVariables';

export interface KeyColorScopeProps extends Omit<ComponentPropsWithoutRef<'div'>, 'color'> {
  /** The eight colours to use inside. Start from a preset in `keyColors` or write your own. */
  color: KeyColor;
}

/**
 * Changes the key colour for everything inside it, at run time.
 * Use it around the whole app to re-brand, or around one section to show two brands on a page.
 * Your colours must keep 4.5:1 contrast: `fill` and `text` against white, and `text` against `subtle`.
 */
export function KeyColorScope({ color, style, children, ...rest }: KeyColorScopeProps) {
  const overrides = keyColorVariables(color) as CSSProperties;

  return (
    <div style={{ ...overrides, ...style }} {...rest}>
      {children}
    </div>
  );
}
