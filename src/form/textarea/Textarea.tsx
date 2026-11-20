import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../theme/cx';
import { control, textarea } from '../control.css';
import { useFieldControl } from '../field/useFieldControl';

export interface TextareaProps extends Omit<ComponentPropsWithoutRef<'textarea'>, 'placeholder'> {
  /** Error styling without a `FormField`. Inside one, the field decides. */
  invalid?: boolean;
  /** Not used in DADS. Put examples in the field description instead. */
  placeholder?: never;
}

/** Multi-line text input. The user can drag it taller. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className, readOnly, rows = 4, ...rest },
  ref,
) {
  const props = useFieldControl(rest, invalid);
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cx(control(), textarea, className)}
      readOnly={props['aria-disabled'] ? true : readOnly}
      {...props}
    />
  );
});
