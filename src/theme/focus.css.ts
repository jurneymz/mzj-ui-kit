import type { StyleRule } from '@vanilla-extract/css';
import { vars } from './tokens.css';

/**
 * DADS focus indicator: 4px black outline, 2px gap, yellow ring.
 * Spread into every interactive element. Do not remove or restyle it per component.
 */
export const focusRing: StyleRule = {
  ':focus-visible': {
    outline: `4px solid ${vars.color.focusOutline}`,
    outlineOffset: 2,
    boxShadow: `0 0 0 2px ${vars.color.focusRing}`,
  },
};

/**
 * Media query for Windows high-contrast and other forced-colour modes, where the browser drops
 * background colours. Anything whose meaning is carried by a fill needs a border or a system colour here.
 */
export const forcedColors = '(forced-colors: active)';

/**
 * Media query for touch screens (a finger, not a mouse). Use it to enlarge a target that is under 44px.
 * Hover needs nothing: every `:hover` rule is limited to devices that can hover by the build.
 */
export const touch = '(pointer: coarse)';

/**
 * Media query for a screen too narrow for a sidebar next to the content (a phone, a split window).
 * `AppShell` moves its navigation into a drawer here.
 */
export const narrowScreen = '(max-width: 768px)';

/** Media query for people who ask for reduced motion. Use it when a style already has an `@media` block. */
export const reducedMotion = '(prefers-reduced-motion: reduce)';

/** Stops animation for people who ask for reduced motion. Spread next to `animation`. */
export const reduceMotion: StyleRule = {
  '@media': { [reducedMotion]: { animation: 'none', transition: 'none' } },
};
