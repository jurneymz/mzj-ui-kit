/** The value of `aria-disabled` as React takes it. */
export type AriaDisabled = boolean | 'true' | 'false' | undefined;

/**
 * Whether a control is marked `aria-disabled`. Such a control stays in the page for the keyboard
 * and for screen readers (unlike `disabled`), so the part itself has to do nothing when it is
 * pressed or typed in. `aria-disabled="false"` and no attribute at all both mean it works.
 */
export function isMarkedDisabled(value: AriaDisabled): boolean {
  if (value === true) return true;
  return value === 'true';
}
