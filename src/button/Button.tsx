import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../theme/cx";
import { button } from "./Button.css";

// Written out by hand (not derived from the recipe) so the published types do not depend on vanilla-extract.
export interface ButtonVariants {
  /** Visual weight. `solid` for the main action on a screen. */
  variant?: "solid" | "outline" | "text";
  /** Height: lg 56px, md 48px, sm 36px. */
  size?: "lg" | "md" | "sm";
}

export type ButtonProps = ComponentPropsWithoutRef<"button"> &
  ButtonVariants & {
    /** Shown before the label. */
    icon?: ReactNode;
    /**
     * Greys the button out and ignores clicks but keeps it focusable,
     * so keyboard and screen-reader users can still find out what it is.
     */
    busy?: boolean;
  };

/** DADS-style button. Accepts every native button attribute. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      size,
      icon,
      busy,
      className,
      children,
      onClick,
      type = "button",
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cx(button({ variant, size }), className)}
        aria-disabled={busy || undefined}
        onClick={busy ? undefined : onClick}
        {...rest}
      >
        {icon}
        {children}
      </button>
    );
  },
);
