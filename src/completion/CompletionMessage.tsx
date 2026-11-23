import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { CompleteFillIcon } from '../icons';
import { cx } from '../theme/cx';
import * as s from './CompletionMessage.css';

export interface CompletionMessageProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** What was done, e.g. "Message sent". */
  title: ReactNode;
  /** What happens next, e.g. "We will reply within 3 business days." */
  children?: ReactNode;
  /** Where to go from here: buttons or links. */
  actions?: ReactNode;
}

/**
 * Shown in place of a form once it has been sent.
 * Focus moves to the title when it appears, so keyboard and screen reader users land on the result
 * instead of being left where the form used to be.
 */
export function CompletionMessage({
  title,
  children,
  actions,
  className,
  ...rest
}: CompletionMessageProps) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <section className={cx(s.root, className)} {...rest}>
      <CompleteFillIcon className={s.mark} />
      <h2 ref={heading} tabIndex={-1} className={s.title}>
        {title}
      </h2>
      {children && <div className={s.body}>{children}</div>}
      {actions && <div className={s.actions}>{actions}</div>}
    </section>
  );
}
