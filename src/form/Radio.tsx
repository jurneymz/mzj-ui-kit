import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './choice.css';
import { useChoiceGroup, type ChoiceSize } from './Fieldset';

export interface RadioProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'size' | 'type' | 'value'
> {
  /** What this option submits. Also what `RadioGroup` compares against its `value`. */
  value: string;
  /** The label. Clicking it selects the option. */
  children?: ReactNode;
  /** Circle: sm 24px, md 32px (default), lg 44px. Inside a group the group decides. */
  size?: ChoiceSize;
  invalid?: boolean;
  /** Class for the wrapping label. `className` goes to the input itself. */
  labelClassName?: string;
}

/** One option of a `RadioGroup`. Can also be used alone with your own `name`, `checked` and `onChange`. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, children, size, invalid, className, labelClassName, onChange, onClick, ...rest },
  ref,
) {
  const group = useChoiceGroup();
  const scale = size ?? group?.size ?? 'md';
  const isInvalid = invalid ?? group?.invalid ?? false;
  const radio = group?.radio;

  return (
    <label className={cx(s.root[scale], labelClassName)}>
      <span className={s.box[scale]}>
        <input
          ref={ref}
          type="radio"
          value={value}
          className={cx(s.radio, className)}
          aria-invalid={isInvalid || undefined}
          {...(radio ? { name: radio.name, checked: radio.value === value } : null)}
          onChange={(event) => {
            if (rest['aria-disabled']) return;
            radio?.select(value);
            onChange?.(event);
          }}
          onClick={(event) => {
            if (rest['aria-disabled']) event.preventDefault();
            onClick?.(event);
          }}
          {...rest}
        />
        <span className={s.radioFrame}>
          <span className={s.dot} />
        </span>
      </span>
      {children != null && <span className={s.text[scale]}>{children}</span>}
    </label>
  );
});
