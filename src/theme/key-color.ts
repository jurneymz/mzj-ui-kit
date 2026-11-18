import dads from '@digital-go-jp/design-tokens';

const key = dads.Color.Key;
const hex = (token: { $value?: unknown }) => String(token.$value);

/**
 * The only colours a project may replace. Defaults are the DADS key colour (blue).
 * To re-brand, change these six values and nothing else. Keep `fill` and `text`
 * at 4.5:1 or more against white, as DADS requires.
 *
 * Example (the keio-rinri-assist mock): fill '#333333', fillHover '#1a1a1a', fillActive '#000000',
 * text '#333333', subtle '#f2f2f2', subtleActive '#e6e6e6'.
 */
export const keyColor = {
  fill: hex(key[800]),
  fillHover: hex(key[900]),
  fillActive: hex(key[1000]),
  text: hex(key[800]),
  subtle: hex(key[50]),
  subtleActive: hex(key[100]),
};
