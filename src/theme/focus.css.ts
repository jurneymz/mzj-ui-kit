import type { StyleRule } from "@vanilla-extract/css";
import { vars } from "./tokens.css";

/**
 * DADS focus indicator: 4px black outline, 2px gap, yellow ring.
 * Spread into every interactive element. Do not remove or restyle it per component.
 */
export const focusRing: StyleRule = {
  ":focus-visible": {
    outline: `4px solid ${vars.color.focusOutline}`,
    outlineOffset: 2,
    boxShadow: `0 0 0 2px ${vars.color.focusRing}`,
  },
};

/**
 * Media query for Windows high-contrast and other forced-colour modes, where the browser drops
 * background colours. Anything whose meaning is carried by a fill needs a border or a system colour here.
 */
export const forcedColors = "(forced-colors: active)";

/** Stops animation for people who ask for reduced motion. Spread next to `animation`. */
export const reduceMotion: StyleRule = {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      animation: "none",
      transition: "none",
    },
  },
};
