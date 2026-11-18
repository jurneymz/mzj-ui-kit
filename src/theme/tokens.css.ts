import { createGlobalTheme } from '@vanilla-extract/css';
import dads from '@digital-go-jp/design-tokens';
import { keyColor } from './key-color';

/**
 * Theme for every component in this library.
 * Values come straight from the official DADS token package, so upgrading the package
 * upgrades the library. Components never write a colour, font or radius by hand.
 */
const hex = (token: { $value?: unknown }) => String(token.$value);
const { Neutral, Primitive, Semantic } = dads.Color;
const gray = Neutral.SolidGray;

export const vars = createGlobalTheme(':root', {
  color: {
    text: hex(gray[800]), // 12.6:1 on white
    textStrong: hex(gray[900]),
    textSecondary: hex(gray[600]), // 5.7:1 on white
    textPlaceholder: hex(gray[536]), // 4.5:1 on white, the lightest text allowed
    textOnFill: hex(Neutral.White),
    textDisabled: hex(gray[420]), // value of a disabled input
    background: hex(Neutral.White),
    surface: hex(Neutral.White),
    surfaceSubtle: hex(gray[50]),
    surfaceHover: hex(gray[50]),
    border: hex(gray[600]),
    borderSubtle: hex(gray[200]),
    track: hex(gray[100]),
    overlay: 'rgba(0, 0, 0, 0.5)',
    disabledFill: hex(gray[300]),
    disabledText: hex(gray[50]), // text on top of disabledFill
    disabledOnSurface: hex(gray[300]), // disabled text and border on a white surface

    key: keyColor.fill,
    keyHover: keyColor.fillHover,
    keyActive: keyColor.fillActive,
    keyText: keyColor.text,
    keySubtle: keyColor.subtle,
    keySubtleActive: keyColor.subtleActive,

    focusOutline: hex(Neutral.Black),
    focusRing: hex(Primitive.Yellow[300]),

    success: hex(Semantic.Success[1]),
    successText: hex(Semantic.Success[2]),
    successSubtle: hex(Primitive.Green[50]),
    error: hex(Semantic.Error[1]),
    errorText: hex(Semantic.Error[2]),
    errorHover: hex(Primitive.Red[1000]),
    errorSubtle: hex(Primitive.Red[50]),
    progress: hex(Primitive.Orange[600]),
    progressText: hex(Primitive.Orange[900]), // 6.4:1 on white, 5.7:1 on the grey card
    progressSubtle: hex(Primitive.Orange[50]),
    progressBorder: hex(Primitive.Orange[200]),
  },
  font: {
    sans: hex(dads.FontFamily.Sans),
    mono: hex(dads.FontFamily.Mono),
  },
  fontSize: {
    14: hex(dads.FontSize[14]),
    16: hex(dads.FontSize[16]),
    18: hex(dads.FontSize[18]),
    20: hex(dads.FontSize[20]),
  },
  fontWeight: { normal: hex(dads.FontWeight[400]), bold: hex(dads.FontWeight[700]) },
  lineHeight: {
    tight: hex(dads.LineHeight[130]),
    base: hex(dads.LineHeight[150]),
    loose: hex(dads.LineHeight[170]),
  },
  radius: {
    4: hex(dads.BorderRadius[4]),
    6: hex(dads.BorderRadius[6]),
    8: hex(dads.BorderRadius[8]),
    12: hex(dads.BorderRadius[12]),
    16: hex(dads.BorderRadius[16]),
    24: hex(dads.BorderRadius[24]),
    full: hex(dads.BorderRadius.Full),
  },
  elevation: { 1: hex(dads.Elevation[1]), 4: hex(dads.Elevation[4]), 8: hex(dads.Elevation[8]) },
  // DADS publishes spacing as a rule (multiples of 8, with 4 for dense spots), not as tokens.
  space: { 4: '4px', 8: '8px', 12: '12px', 16: '16px', 24: '24px', 32: '32px', 40: '40px' },
  motion: {
    fast: '150ms ease',
    base: '200ms ease',
    layout: '350ms cubic-bezier(0.22, 1, 0.36, 1)',
  },
});
