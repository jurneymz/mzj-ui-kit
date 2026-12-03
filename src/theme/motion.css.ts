import { keyframes, styleVariants } from '@vanilla-extract/css';
import { reducedMotion } from './focus.css';
import { vars } from './tokens.css';

/**
 * Every way something appears or goes away, in one place. A component does not draw its own
 * movement: it takes one from here, so the whole library moves the same way, and changing a
 * movement here changes it everywhere. How long they take is `vars.motion` (0.1 second).
 *
 * Three ways to use one:
 *   - in a style of its own:        `style([enter.rise, { ... }])`
 *   - inside a selector:            `'&[open]': entering.grow`
 *   - on any element, from an app:  `<Card className={enter.rise} />`
 */

/** How far something travels as it appears. Small: it settles, it does not fly in. */
const STEP = '8px';

const shown = { opacity: 1, transform: 'none' };

const appear = {
  /** In place: a panel of tabs, a row added to a list. */
  fade: keyframes({ from: { opacity: 0 }, to: { opacity: 1 } }),
  /** From just under its place: a message, a toast, a tooltip above its word. */
  rise: keyframes({ from: { opacity: 0, transform: `translateY(${STEP})` }, to: shown }),
  /** From just above its place: a menu, a list or a calendar under its button. */
  drop: keyframes({ from: { opacity: 0, transform: `translateY(-${STEP})` }, to: shown }),
  /**
   * From just under its place, at full strength from the first frame: a new line of a log, whose
   * text must be readable at once.
   */
  settle: keyframes({ from: { transform: 'translateY(4px)' }, to: { transform: 'none' } }),
  /** From a little smaller: a dialog in the middle of the screen. */
  grow: keyframes({ from: { opacity: 0, transform: 'scale(0.97)' }, to: shown }),
  /** From a little to the right: a panel beside the content. */
  fromRight: keyframes({ from: { opacity: 0, transform: 'translateX(24px)' }, to: shown }),
  /** From outside the right edge of the screen: a drawer. */
  fromEdge: keyframes({ from: { transform: 'translateX(100%)' }, to: { transform: 'none' } }),
};

const disappear = {
  fade: keyframes({ from: { opacity: 1 }, to: { opacity: 0 } }),
  /** Back to the right, where `fromRight` came from. */
  toRight: keyframes({ from: shown, to: { opacity: 0, transform: 'translateX(24px)' } }),
};

export type Enter = keyof typeof appear;
export type Leave = keyof typeof disappear;

/** A movement and its stop for reduced motion. Written by hand, so the published types stay self-contained. */
export interface MotionRule {
  animation: string;
  '@media': Record<string, { animation: string }>;
}

const still = { '@media': { [reducedMotion]: { animation: 'none' } } };

/** For every kind in `frames`, what `make` gives for it. */
function forEach<Kind extends string, Made>(
  frames: Record<Kind, string>,
  make: (kind: Kind) => Made,
): Record<Kind, Made> {
  const kinds = Object.keys(frames) as Kind[];
  return Object.fromEntries(kinds.map((kind) => [kind, make(kind)])) as Record<Kind, Made>;
}

/** The value of `animation` for something that appears: `animation: enterAnimation.rise`. */
export const enterAnimation = forEach(
  appear,
  (kind) => `${appear[kind]} ${vars.motion.enter} both`,
);
/** The same for something that goes away. It stays gone when the movement has ended. */
export const leaveAnimation = forEach(
  disappear,
  (kind) => `${disappear[kind]} ${vars.motion.leave} forwards`,
);

/**
 * A rule for something that appears, to put inside a selector: `'&[open]': entering.grow`.
 * Nothing moves for people who ask for reduced motion.
 */
export const entering = forEach(appear, (kind): MotionRule => ({
  animation: enterAnimation[kind],
  ...still,
}));
/** The same for something that goes away. */
export const leaving = forEach(disappear, (kind): MotionRule => ({
  animation: leaveAnimation[kind],
  ...still,
}));

/** One class for each way of appearing: `enter.fade`, `enter.rise`, `enter.drop`... */
export const enter = styleVariants(entering);
/** One class for each way of going away: `leave.fade`, `leave.toRight`. */
export const leave = styleVariants(leaving);
