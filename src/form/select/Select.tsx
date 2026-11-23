import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { ArrowDownIcon } from '../../icons';
import { cx } from '../../theme/cx';
import { control, select, selectArrow, selectWrap } from '../control.css';
import { useFieldControl } from '../field/useFieldControl';
import type { ControlSize } from '../input/Input';
import { useMergedRefs } from '../../theme/useMergedRefs';

export interface SelectProps extends Omit<ComponentPropsWithoutRef<'select'>, 'size' | 'multiple'> {
  /** Height: lg 56px, md 48px, sm 40px. */
  size?: ControlSize;
  /** Error styling without a `FormField`. Inside one, the field decides. */
  invalid?: boolean;
  /** Class for the wrapper that positions the arrow. `className` goes to the select itself. */
  wrapperClassName?: string;
}

/**
 * Native select, so the option list is the one the device provides (wheel on phones, type-ahead on desktop).
 * Pass `<option>` elements as children. For an empty first choice use `<option value="">Select...</option>`.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { size, invalid, className, wrapperClassName, children, ...rest },
  ref,
) {
  const { fieldRef, ...props } = useFieldControl<typeof rest, HTMLSelectElement>(rest, invalid);
  const mergedRef = useMergedRefs(ref, fieldRef);
  return (
    <div className={cx(selectWrap, wrapperClassName)}>
      <select ref={mergedRef} className={cx(control({ size }), select, className)} {...props}>
        {children}
      </select>
      <ArrowDownIcon className={selectArrow} />
    </div>
  );
});
