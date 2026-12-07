import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { CheckIcon } from '../../icons';
import { cx } from '../../theme/cx';
import { isMarkedDisabled } from '../../hooks/markedDisabled';
import { useControllableState } from '../../hooks/useControllableState';
import * as s from './Switch.css';

export interface SwitchProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'onChange' | 'value' | 'role' | 'type'
> {
  /** On or off, when the parent keeps the state. */
  checked?: boolean;
  /** The starting state, when the switch keeps it itself. */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** With a name, "on" is sent with the form while the switch is on. */
  name?: string;
  /** The label, shown after the switch. Say what is switched: "Email notifications". */
  children?: ReactNode;
}

/**
 * The DADS on/off switch, for a setting that takes effect at once (no Save button).
 * For a choice that is sent with a form, use `Checkbox`.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, defaultChecked = false, onChange, onClick, name, id, className, children, ...rest },
  ref,
) {
  const [on, setOn] = useControllableState(checked, defaultChecked, onChange);
  const ownId = useId();
  const buttonId = id ?? ownId;
  // Marked `aria-disabled`, it keeps the focus and stays as it is. Otherwise a press switches
  // it, and then calls the `onClick` of the app, if there is one.
  const locked = isMarkedDisabled(rest['aria-disabled']);
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    setOn(!on);
    onClick?.(event);
  };

  return (
    <span className={cx(s.root, className)}>
      <button
        ref={ref}
        id={buttonId}
        type="button"
        role="switch"
        aria-checked={on}
        className={s.button}
        {...rest}
        onClick={handleClick}
      >
        <span className={s.track}>
          <span className={s.thumb}>
            <CheckIcon className={s.check} />
          </span>
        </span>
      </button>
      {/* Pressing the label presses the switch, and names it for screen readers. */}
      {children && (
        <label htmlFor={buttonId} className={s.label}>
          {children}
        </label>
      )}
      {name && on && <input type="hidden" name={name} value="on" />}
    </span>
  );
});
