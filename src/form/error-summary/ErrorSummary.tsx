import { useId, type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from 'react';
import { useMessages } from '../../locale/LocaleContext';
import { cx } from '../../theme/cx';
import { ToneIcon } from '../../tone/ToneIcon';
import * as s from './ErrorSummary.css';

export interface ErrorSummaryItem {
  /** `name` of the control that has the problem. Pressing the message moves focus to it. */
  name: string;
  message: ReactNode;
}

export interface ErrorSummaryProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** The problems, in the order of the fields. With none, nothing is rendered. */
  errors: ErrorSummaryItem[];
  /** Default: "There is a problem". */
  title?: ReactNode;
}

/**
 * Every problem of a form in one place, at the top of the form. Put it inside the <form>.
 * It is read aloud when it appears, and each message is a button that goes to its field.
 * Keep the message next to each field as well: this list is an overview, not a replacement.
 */
export function ErrorSummary({ errors, title, className, ...rest }: ErrorSummaryProps) {
  const messages = useMessages();
  const titleId = useId();

  const handleGoToField = (event: MouseEvent<HTMLButtonElement>) => {
    const { name } = event.currentTarget.dataset;
    const form = event.currentTarget.closest('form');
    form?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  };

  if (errors.length === 0) return null;

  return (
    <div role="alert" aria-labelledby={titleId} className={cx(s.summary, className)} {...rest}>
      <ToneIcon tone="error" />
      <div className={s.text}>
        <h2 id={titleId} className={s.title}>
          {title ?? messages.errorSummary.title}
        </h2>
        <ul className={s.list}>
          {errors.map((error) => (
            <li key={error.name}>
              <button
                type="button"
                data-name={error.name}
                className={s.link}
                onClick={handleGoToField}
              >
                {error.message}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
