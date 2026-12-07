import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { isMarkedDisabled } from '../../hooks/markedDisabled';
import { cx } from '../../theme/cx';
import { control } from '../control.css';
import { useFieldControl } from '../field/useFieldControl';
import { useMergedRefs } from '../../hooks/useMergedRefs';

export type ControlSize = 'lg' | 'md' | 'sm';

export interface InputProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'size' | 'placeholder'
> {
  /** Height: lg 56px, md 48px (lines up with the default Button), sm 40px. */
  size?: ControlSize;
  /** Error styling without a `FormField`. Inside one, the field decides. */
  invalid?: boolean;
  /**
   * DADS does not use placeholders: they vanish while typing and are easy to mistake for a value.
   * Put examples in the field description instead.
   */
  placeholder?: never;
}

/** Single-line text input. Works on its own (give it an `aria-label`) or inside a `FormField`. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size, invalid, className, readOnly, ...rest },
  ref,
) {
  const { fieldRef, ...props } = useFieldControl(rest, invalid);
  const mergedRef = useMergedRefs(ref, fieldRef);
  return (
    <input
      ref={mergedRef}
      className={cx(control({ size }), className)}
      // aria-disabled keeps the input focusable and readable; it must not be editable.
      readOnly={isMarkedDisabled(props['aria-disabled']) || readOnly}
      {...props}
    />
  );
});
