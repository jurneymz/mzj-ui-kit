import type { KeyColor } from './keyColors';

/** A colour as people see it: how light, how vivid, which hue (OKLCH). */
interface Shade {
  lightness: number;
  chroma: number;
  hue: number;
}

const WHITE = '#ffffff';
/** The least contrast DADS and WCAG AA allow between text and its background. */
const READABLE = 4.5;

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** True for "#rgb" and "#rrggbb", the only forms `createKeyColor` reads. */
export function isHexColor(value: string) {
  return HEX.test(value);
}

/** "#abc" or "#AABBCC" -> [r, g, b], each 0 to 1. */
function channels(hex: string) {
  let digits = hex.slice(1);
  if (digits.length === 3) digits = digits.replace(/./g, '$&$&');
  return [0, 2, 4].map((at) => parseInt(digits.slice(at, at + 2), 16) / 255);
}

const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const fromLinear = (channel: number) =>
  channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;

function toShade(hex: string): Shade {
  const [r, g, b] = channels(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const greenRed = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const blueYellow = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    lightness: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    chroma: Math.hypot(greenRed, blueYellow),
    hue: Math.atan2(blueYellow, greenRed),
  };
}

/** The shade as linear red, green and blue. Values outside 0 to 1 mean a screen cannot show it. */
function toLinearRgb({ lightness, chroma, hue }: Shade) {
  const greenRed = chroma * Math.cos(hue);
  const blueYellow = chroma * Math.sin(hue);
  const l = (lightness + 0.3963377774 * greenRed + 0.2158037573 * blueYellow) ** 3;
  const m = (lightness - 0.1055613458 * greenRed - 0.0638541728 * blueYellow) ** 3;
  const s = (lightness - 0.0894841775 * greenRed - 1.291485548 * blueYellow) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const onScreen = (channel: number) => channel >= -0.0005 && channel <= 1.0005;

function toHex(shade: Shade) {
  // Too vivid for a screen at this lightness: make it greyer until it fits.
  let rgb = toLinearRgb(shade);
  let chroma = shade.chroma;
  while (!rgb.every(onScreen) && chroma > 0.001) {
    chroma *= 0.95;
    rgb = toLinearRgb({ ...shade, chroma });
  }
  const pairs = rgb.map((channel) => {
    const value = Math.round(Math.min(Math.max(fromLinear(channel), 0), 1) * 255);
    return value.toString(16).padStart(2, '0');
  });
  return `#${pairs.join('')}`;
}

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two colours, 1 to 21. */
function contrast(first: string, second: string) {
  const lighter = Math.max(luminance(first), luminance(second));
  const darker = Math.min(luminance(first), luminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Makes the eight colours of a key colour from one colour.
 *
 * ```ts
 * <KeyColorScope color={createKeyColor('#0f766e')}>
 * ```
 *
 * - `fill` and `text` are your colour. If white text on it, or it on the pale backgrounds, would be
 *   under 4.5:1, it is darkened (same hue) just enough to reach 4.5:1.
 * - `fillHover` and `fillActive` are one and two steps darker.
 * - `subtle`, `subtleActive`, `tint` and `tintActive` are four light tints of the same hue, each a
 *   little stronger than the one before, like steps 50, 100, 200 and 300 of a DADS colour scale.
 *
 * @param fill "#rgb" or "#rrggbb".
 */
export function createKeyColor(fill: string): KeyColor {
  if (!isHexColor(fill))
    throw new Error(`createKeyColor: "${fill}" is not a hex colour like #0f766e`);

  const base = toShade(fill);
  const subtle = toHex({ ...base, lightness: 0.96, chroma: Math.min(base.chroma, 0.025) });
  const subtleActive = toHex({ ...base, lightness: 0.92, chroma: Math.min(base.chroma, 0.05) });
  const tint = toHex({ ...base, lightness: 0.88, chroma: Math.min(base.chroma, 0.07) });
  const tintActive = toHex({ ...base, lightness: 0.8, chroma: Math.min(base.chroma, 0.1) });

  const readable = (color: string) =>
    contrast(color, WHITE) >= READABLE && contrast(color, subtleActive) >= READABLE;

  let lightness = base.lightness;
  let main = fill.toLowerCase();
  while (!readable(main) && lightness > 0) {
    lightness = Math.max(lightness - 0.01, 0);
    main = toHex({ ...base, lightness });
  }

  return {
    fill: main,
    fillHover: toHex({ ...base, lightness: Math.max(lightness - 0.07, 0) }),
    fillActive: toHex({ ...base, lightness: Math.max(lightness - 0.14, 0) }),
    text: main,
    subtle,
    subtleActive,
    tint,
    tintActive,
  };
}
