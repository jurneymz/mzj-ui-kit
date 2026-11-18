import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import { iconButton } from './IconButton.css';

/** Round button that shows only an icon. The type makes `aria-label` mandatory. */
export type IconButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'aria-label'> & { 'aria-label': string };

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, type = 'button', ...rest },
  ref,
) {
  return <button ref={ref} type={type} className={cx(iconButton, className)} {...rest} />;
});
