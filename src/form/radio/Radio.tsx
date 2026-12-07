import {
  forwardRef,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { isMarkedDisabled } from '../../hooks/markedDisabled';
import { cx } from '../../theme/cx';
import * as s from '../choice.css';
import { useChoiceGroup, type ChoiceSize } from '../fieldset/ChoiceGroupContext';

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
  const { size: scale, invalid: isInvalid, radio } = useChoiceGroup({ size, invalid });
  // aria-disabled keeps the radio focusable; it must not change.
  const locked = isMarkedDisabled(rest['aria-disabled']);

  // Inside a RadioGroup the group owns the name and decides which radio is selected.
  let groupProps = {};
  if (radio) groupProps = { name: radio.name, checked: radio.value === value };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (locked) return;
    if (radio) radio.select(value);
    onChange?.(event);
  };

  const handleClick = (event: MouseEvent<HTMLInputElement>) => {
    if (locked) event.preventDefault();
    onClick?.(event);
  };

  return (
    <label className={cx(s.root[scale], labelClassName)}>
      <span className={s.box[scale]}>
        <input
          ref={ref}
          type="radio"
          value={value}
          className={cx(s.radio, className)}
          // A single radio cannot carry aria-invalid (the group does), so the error look uses a data attribute.
          data-invalid={isInvalid || undefined}
          {...groupProps}
          onChange={handleChange}
          onClick={handleClick}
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
