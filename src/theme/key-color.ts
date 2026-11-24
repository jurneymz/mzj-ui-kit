import dads from '@digital-go-jp/design-tokens';
import type { KeyColor } from './keyColors';

const key = dads.Color.Key;
const hex = (token: { $value?: unknown }) => String(token.$value);

/**
 * The key colour built into the stylesheet: the DADS key colour (blue), read from the token package.
 * The steps are the ones the DADS components use: 900 for fills and text, 1000 hovered, 1200 pressed.
 * Change these eight values to re-brand the whole library at build time. Keep `fill` and `text` at 4.5:1
 * or more against white, as DADS requires.
 *
 * To change the colour without rebuilding (per app, or per section of a page), use `KeyColorScope`
 * with a preset from `keyColors` instead.
 */
export const keyColor: KeyColor = {
  fill: hex(key[900]),
  fillHover: hex(key[1000]),
  fillActive: hex(key[1200]),
  text: hex(key[900]),
  subtle: hex(key[50]),
  subtleActive: hex(key[100]),
  tint: hex(key[200]),
  tintActive: hex(key[300]),
};
