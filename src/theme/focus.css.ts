import type { StyleRule } from '@vanilla-extract/css';
import { vars } from './tokens.css';

/**
 * The colours of the focus indicator. Left alone they follow the key colour (also inside a
 * `KeyColorScope`): a line in the key colour, a white ring between it and what has the focus,
 * and the palest key colour behind a focused link or line of text.
 *
 * An app chooses them with `FocusColorScope` (see `focusColors.ts`), which sets the three
 * variables named below. The line must stand out from what is around it by 3:1 or more.
 */
export const focus = {
  outline: `var(--mzj-focus-outline, ${vars.color.key})`,
  ring: `var(--mzj-focus-ring, ${vars.color.surface})`,
  fill: `var(--mzj-focus-fill, ${vars.color.keySubtle})`,
};

/**
 * The focus indicator, in the DADS shape: a 4px line, a 2px gap, a ring.
 * Spread into every interactive element. Do not remove or restyle it per component.
 */
export const focusRing: StyleRule = {
  ':focus-visible': {
    outline: `4px solid ${focus.outline}`,
    outlineOffset: 2,
    boxShadow: `0 0 0 2px ${focus.ring}`,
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
