import type { KeyboardEvent } from 'react';

/** The key code every key press has while an input method is at work. */
const INPUT_METHOD = 229;

/**
 * Whether a key was pressed while Japanese, Korean or Chinese text is being composed. Enter then
 * confirms the conversion and the arrows choose one: the keys belong to the input method, not
 * to the part.
 *
 * Safari says the composition is over one key too early, so the Enter that confirms it is only
 * known by its key code.
 */
export function isComposing(event: KeyboardEvent): boolean {
  if (event.nativeEvent.isComposing) return true;
  return event.keyCode === INPUT_METHOD;
}
