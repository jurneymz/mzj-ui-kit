import type { ComponentPropsWithoutRef } from 'react';
import { visuallyHidden } from './VisuallyHidden.css';

/** Text for screen readers only. Use it when meaning is otherwise carried by colour or an icon. */
export function VisuallyHidden(props: ComponentPropsWithoutRef<'span'>) {
  return <span className={visuallyHidden} {...props} />;
}
