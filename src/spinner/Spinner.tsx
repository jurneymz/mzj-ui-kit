import type { ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './Spinner.css';

export interface SpinnerProps extends ComponentPropsWithoutRef<'span'> {
  /** Default: `md` (24px). `sm` is 16px, `lg` is 40px. */
  size?: 'sm' | 'md' | 'lg';
  /** What is loading, for screen readers. Default: "Loading". */
  label?: string;
}

/** Shows that something is loading. It takes the colour of the text around it. */
export function Spinner({ size = 'md', label, className, ...rest }: SpinnerProps) {
  const messages = useMessages();
  return (
    <span role="status" className={cx(s.root, className)} {...rest}>
      <span className={s.ring[size]} />
      <VisuallyHidden>{label ?? messages.spinner.label}</VisuallyHidden>
    </span>
  );
}
