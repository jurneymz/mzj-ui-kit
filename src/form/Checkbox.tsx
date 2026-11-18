import {
  forwardRef,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';
import { cx } from '../theme/cx';
import * as s from './choice.css';
import { useChoiceGroup, type ChoiceSize } from './Fieldset';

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
  const group = useChoiceGroup();
  const scale = size ?? group?.size ?? 'md';
  const isInvalid = invalid ?? group?.invalid ?? false;
  const inner = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx(s.root[scale], labelClassName)}>
      <span className={s.box[scale]}>
        <input
          ref={(node) => {
            inner.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
          }}
          type="checkbox"
          className={cx(s.checkbox, className)}
          aria-invalid={isInvalid || undefined}
          // aria-disabled keeps the box focusable; it must not change.
          onClick={(event) => {
            if (rest['aria-disabled']) event.preventDefault();
            onClick?.(event);
          }}
          {...rest}
        />
        <span className={s.checkboxFrame}>
          <svg className={s.mark} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path className={s.check} d="M5 12.5 10 17.5 19 7.5" />
            <path className={s.dash} d="M6 12h12" />
          </svg>
        </span>
      </span>
      {children != null && <span className={s.text[scale]}>{children}</span>}
    </label>
  );
});
