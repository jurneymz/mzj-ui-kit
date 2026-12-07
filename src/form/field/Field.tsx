import { useCallback, useId, useMemo, useState, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../theme/cx';
import * as s from './Field.css';
import { FieldContext, type ControlProps, type FieldContextValue, type Part } from './FieldContext';

export interface FieldProps extends ComponentPropsWithoutRef<'div'> {
  /** Marks the control as invalid. Defaults to true whenever a `FieldError` is rendered inside. */
  invalid?: boolean;
  /** Tells assistive technology that an answer is needed. Show it with `RequiredMark` in the label. */
  required?: boolean;
  /** Id for the control. Generated when omitted. */
  controlId?: string;
  /**
   * Props for the control inside, wherever it sits in the children: name, onChange, onBlur and ref.
   * This is how a form library registers the control (`controlProps={register('email')}`).
   */
  controlProps?: ControlProps;
}

/** Groups one control with its label, description and error, and wires their ids together. */
export function Field({
  invalid,
  required = false,
  controlId,
  controlProps,
  className,
  children,
  ...rest
}: FieldProps) {
  const auto = useId();
  const [has, setHas] = useState<Record<Part, boolean>>({ description: false, error: false });
  const register = useCallback((part: Part) => {
    // The same object when nothing changes, so the field is not drawn again for nothing.
    const set = (present: boolean) =>
      setHas((before) => {
        if (before[part] === present) return before;
        return { ...before, [part]: present };
      });
    set(true);
    return () => set(false);
  }, []);

  const value = useMemo<FieldContextValue>(
    () => ({
      controlId: controlId ?? `${auto}-control`,
      descriptionId: `${auto}-description`,
      errorId: `${auto}-error`,
      has,
      invalid: invalid ?? has.error,
      required,
      controlProps,
      register,
    }),
    [auto, controlId, controlProps, has, invalid, required, register],
  );
  return (
    <FieldContext.Provider value={value}>
      <div className={cx(s.root, className)} {...rest}>
        {children}
      </div>
    </FieldContext.Provider>
  );
}
