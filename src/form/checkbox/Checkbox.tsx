import {
  forwardRef,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type MouseEvent,
} from 'react';
import { isMarkedDisabled } from '../../hooks/markedDisabled';
import { cx } from '../../theme/cx';
import { useMergedRefs } from '../../hooks/useMergedRefs';
import { CheckIcon, RemoveIcon } from '../../icons';
import * as s from '../choice.css';
import { useChoiceGroup, type ChoiceSize } from '../fieldset/ChoiceGroupContext';

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'type'> {
  /** The label. Clicking it toggles the box. Without it, pass `aria-label`. */
  children?: ReactNode;
  /** Box: sm 24px, md 32px (default), lg 44px. Inside a `Fieldset` the group decides. */
  size?: ChoiceSize;
  /** Error styling. Inside a `Fieldset` with an error this is set for you. */
  invalid?: boolean;
  /** Shows a dash: some, not all, of a set of sub-items are checked. */
  indeterminate?: boolean;
  /** Class for the wrapping label. `className` goes to the input itself. */
  labelClassName?: string;
}

/** A yes/no choice, or one of several that can be combined. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { children, size, invalid, indeterminate = false, className, labelClassName, onClick, ...rest },
  ref,
) {
  const { size: scale, invalid: isInvalid } = useChoiceGroup({ size, invalid });
  const inner = useRef<HTMLInputElement | null>(null);
  const inputRef = useMergedRefs(inner, ref);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  // aria-disabled keeps the box focusable; it must not change.
  const handleClick = (event: MouseEvent<HTMLInputElement>) => {
    if (isMarkedDisabled(rest['aria-disabled'])) event.preventDefault();
    onClick?.(event);
  };

  return (
    <label className={cx(s.root[scale], labelClassName)}>
      <span className={s.box[scale]}>
        <input
          ref={inputRef}
          type="checkbox"
          className={cx(s.checkbox, className)}
          aria-invalid={isInvalid || undefined}
          onClick={handleClick}
          {...rest}
        />
        <span className={s.checkboxFrame}>
          {/* Both icons sit in the box; CSS shows the one that matches the state of the input. */}
          <CheckIcon className={s.check} />
          <RemoveIcon className={s.dash} />
        </span>
      </span>
      {children != null && <span className={s.text[scale]}>{children}</span>}
    </label>
  );
});
