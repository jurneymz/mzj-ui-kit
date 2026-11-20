import { useCallback, useId, useMemo, useState, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../theme/cx';
import * as s from './Field.css';
import { FieldContext, FieldContextValue, Part } from './FieldContext';

export interface FieldProps extends ComponentPropsWithoutRef<'div'> {
  /** Marks the control as invalid. Defaults to true whenever a `FieldError` is rendered inside. */
  invalid?: boolean;
  /** Tells assistive technology that an answer is needed. Show it with `RequiredMark` in the label. */
  required?: boolean;
  /** Id for the control. Generated when omitted. */
  controlId?: string;
}

/** Groups one control with its label, description and error, and wires their ids together. */
export function Field({
  invalid,
  required = false,
  controlId,
  className,
  children,
  ...rest
}: FieldProps) {
  const auto = useId();
  const [has, setHas] = useState<Record<Part, boolean>>({ description: false, error: false });
  const register = useCallback((part: Part) => {
    setHas((prev) => ({ ...prev, [part]: true }));
    return () => setHas((prev) => ({ ...prev, [part]: false }));
  }, []);

  const value = useMemo<FieldContextValue>(
    () => ({
      controlId: controlId ?? `${auto}-control`,
      descriptionId: `${auto}-description`,
      errorId: `${auto}-error`,
      has,
      invalid: invalid ?? has.error,
      required,
      register,
    }),
    [auto, controlId, has, invalid, required, register],
  );
  return (
    <FieldContext.Provider value={value}>
      <div className={cx(s.field, className)} {...rest}>
        {children}
      </div>
    </FieldContext.Provider>
  );
}
