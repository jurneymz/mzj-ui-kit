import { createGlobalTheme, createGlobalThemeContract } from '@vanilla-extract/css';
import dads from '@digital-go-jp/design-tokens';
import { keyColor } from './key-color';
import { typography } from './typography';

/**
 * Theme for every component in this library.
 * Values come straight from the official DADS token package, so upgrading the package
 * upgrades the library. Components never write a colour, font or radius by hand.
 */
const hex = (token: { $value?: unknown }) => String(token.$value);
const { Neutral, Primitive, Semantic } = dads.Color;
const gray = Neutral.SolidGray;
/** The name `vars.motion.duration` gets below, for the other motion values to refer to. */
const MOTION_DURATION = '--mzj-motion-duration';

const values = {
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
    divider: hex(gray[420]), // the DADS line between regions: under a header, between table rows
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
    keyTint: keyColor.tint,
    keyTintActive: keyColor.tintActive,

    /** The darkest line: under a table header, round a field the pointer is on. */
    lineStrong: hex(Neutral.Black),

    info: hex(Primitive.Blue[900]), // the DADS information banner
    infoText: hex(Primitive.Blue[900]),
    infoSubtle: hex(Primitive.Blue[50]),
    warning: hex(Semantic.Warning.Yellow[2]), // 4.3:1 on white, enough for a border or an icon
    warningText: hex(Primitive.Yellow[1100]),
    warningSubtle: hex(Primitive.Yellow[50]),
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
  // Typography is defined in typography.ts, the one file to edit to change it.
  font: typography.family,
  fontSize: typography.size,
  fontWeight: typography.weight,
  lineHeight: typography.lineHeight,
  // Text styles by purpose: vars.text.label.size, vars.text.label.weight, vars.text.label.lineHeight.
  text: typography.text,
  radius: {
    4: hex(dads.BorderRadius[4]),
    6: hex(dads.BorderRadius[6]),
    8: hex(dads.BorderRadius[8]),
    12: hex(dads.BorderRadius[12]),
    16: hex(dads.BorderRadius[16]),
    24: hex(dads.BorderRadius[24]),
    full: hex(dads.BorderRadius.Full),
  },
  // Sizes that repeat across components. A width or height used in one place stays in that place.
  size: {
    /** The smallest thing a finger can press (DADS). */
    target: '44px',
    /** Heights of inputs. Buttons share `md` and `lg`. */
    control: { sm: '40px', md: '48px', lg: '56px' },
    /** DADS icon sizes. */
    icon: { sm: '16px', md: '24px', lg: '32px', xl: '40px' },
  },
  elevation: { 1: hex(dads.Elevation[1]), 4: hex(dads.Elevation[4]), 8: hex(dads.Elevation[8]) },
  // DADS publishes spacing as a rule (multiples of 8, with 4 for dense spots), not as tokens.
  space: { 4: '4px', 8: '8px', 12: '12px', 16: '16px', 24: '24px', 32: '32px', 40: '40px' },
  /**
   * How long anything takes to change: one length for the whole library. Set
   * `--mzj-motion-duration` on `:root` in your own CSS and every change follows.
   * Things that keep turning (a spinner, a skeleton) have their own period: that is not a change.
   */
  motion: {
    duration: '100ms',
    /** A colour, a size or a place that changes on something that stays. */
    change: `var(${MOTION_DURATION}) ease`,
    /** Something that appears: quick at first, then settling. */
    enter: `var(${MOTION_DURATION}) ease-out`,
    /** Something that goes away: slow at first, then gone. */
    leave: `var(${MOTION_DURATION}) ease-in`,
    /**
     * A change the eye has to follow, because the words around it move: text taken out of a
     * sentence. Three times the length, and still set by the one duration.
     */
    follow: `calc(var(${MOTION_DURATION}) * 3) ease`,
  },
};

/**
 * The theme as CSS custom properties with stable, readable names: `--mzj-color-key`,
 * `--mzj-text-body-size`, `--mzj-radius-8`, and so on (the path through the object, joined with "-").
 * Because the names are stable, a project can override any of them in its own CSS, or for part of a
 * page with `KeyColorScope`, without rebuilding the library.
 */
export const vars = createGlobalThemeContract(values, (_value, path) => `mzj-${path.join('-')}`);

createGlobalTheme(':root', vars, values);
