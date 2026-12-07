import { forwardRef, type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from 'react';
import { isMarkedDisabled } from '../hooks/markedDisabled';

import { cx } from '../theme/cx';
import * as s from './IconButton.css';

export interface IconButtonProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'aria-label' | 'children'
> {
  /** The icon to show. Any node works: an inline SVG, an icon component, an image. */
  icon: ReactNode;
  /** What the button does, for screen readers. Required because there is no visible text. */
  'aria-label': string;
  /**
   * `solid` (default): dark circle that stands out on its own, e.g. closing a dialog.
   * `ghost`: no fill until hovered, for a button beside text, e.g. removing a row.
   */
  variant?: 'solid' | 'ghost';
}

/**
 * Round button that shows only an icon.
 * The icon is a prop rather than children, so nothing but an icon can end up inside,
 * and it reads the same way as `<Button icon={...}>`.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, variant = 'solid', className, type = 'button', onClick, ...rest },
  ref,
) {
  // Marked `aria-disabled`, it keeps the focus and does nothing when pressed.
  const inert = isMarkedDisabled(rest['aria-disabled']);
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
      className={cx(s.root[variant], className)}
      {...rest}
      onClick={handleClick}
    >
      {icon}
    </button>
  );
});
