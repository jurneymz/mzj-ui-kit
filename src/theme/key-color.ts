import dads from '@digital-go-jp/design-tokens';
import type { KeyColor } from './keyColors';

const key = dads.Color.Key;
const hex = (token: { $value?: unknown }) => String(token.$value);

/**
 * The key colour built into the stylesheet: the DADS key colour (blue), read from the token package.
 * Change these six values to re-brand the whole library at build time. Keep `fill` and `text` at 4.5:1
 * or more against white, as DADS requires.
 *
 * To change the colour without rebuilding (per app, or per section of a page), use `KeyColorScope`
 * with a preset from `keyColors` instead.
 */
export const keyColor: KeyColor = {
  fill: hex(key[800]),
  fillHover: hex(key[900]),
  fillActive: hex(key[1000]),
  text: hex(key[800]),
  subtle: hex(key[50]),
  subtleActive: hex(key[100]),
};
