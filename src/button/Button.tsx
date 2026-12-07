import { forwardRef, type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from 'react';
import { isMarkedDisabled } from '../hooks/markedDisabled';
import { cx } from '../theme/cx';
import * as s from './Button.css';

// Written out by hand (not derived from the recipe) so the published types do not depend on vanilla-extract.
export interface ButtonVariants {
  /** Visual weight. `solid` for the main action on a screen. */
  variant?: 'solid' | 'outline' | 'text';
  /** Height: lg 56px, md 48px, sm 36px. */
  size?: 'lg' | 'md' | 'sm';
}

export type ButtonProps = ComponentPropsWithoutRef<'button'> &
  ButtonVariants & {
    /** Shown before the label. */
    icon?: ReactNode;
    /**
     * Greys the button out and ignores presses (a submit button does not send its form) but
     * keeps it focusable, so keyboard and screen-reader users can still find out what it is.
     * `aria-disabled` does the same.
     */
    busy?: boolean;
  };

/** DADS-style button. Accepts every native button attribute. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, icon, busy, className, children, onClick, type = 'button', ...rest },
  ref,
) {
  // A button that is busy or marked `aria-disabled` does nothing at all: not its own `onClick`,
  // and not what the browser would do for it (send or reset the form it is in).
  const inert = busy || isMarkedDisabled(rest['aria-disabled']);
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (inert) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={cx(s.root({ variant, size }), className)}
      aria-disabled={busy || undefined}
      {...rest}
      onClick={handleClick}
    >
      {icon}
      {children}
    </button>
  );
});
