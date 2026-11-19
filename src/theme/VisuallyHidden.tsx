import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { visuallyHidden } from './VisuallyHidden.css';

/** Text for screen readers only. Use it when meaning is otherwise carried by colour or an icon. */
export const VisuallyHidden = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<'span'>>(
  function VisuallyHidden(props, ref) {
    return <span ref={ref} className={visuallyHidden} {...props} />;
  },
);
