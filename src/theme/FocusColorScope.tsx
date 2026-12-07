import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import { createFocusColor } from './createFocusColor';
import { focusColorVariables, type FocusColor } from './focusColors';

export interface FocusColorScopeProps extends Omit<ComponentPropsWithoutRef<'div'>, 'color'> {
  /**
   * One colour, as "#0f766e": the line, the ring and the ground behind focused text are made
   * from it (`createFocusColor`).
   * Or the three written out: `{ outline, ring, fill }`, where what is left out follows the key
   * colour. `focusColors.dads` is the DADS black and yellow.
   */
  color: string | FocusColor;
}

/**
 * Sets the colours of the focus indicator for everything inside it, at run time.
 * Without it the indicator follows the key colour. Use it around the whole app for a focus colour
 * of your own, or around one part of a page (a dark header, where the usual colour would not show).
 */
export function FocusColorScope({ color, style, children, ...rest }: FocusColorScopeProps) {
  // One colour is turned into the three; three are taken as they are.
  let colors = color;
  if (typeof colors === 'string') colors = createFocusColor(colors);
  const overrides = focusColorVariables(colors) as CSSProperties;

  return (
    <div style={{ ...overrides, ...style }} {...rest}>
      {children}
    </div>
  );
}
