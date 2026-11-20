import { type ReactNode } from 'react';
import { Field, FieldProps } from './Field';
import { FieldDescription } from './FieldDescription';
import { FieldError } from './FieldError';
import { FieldLabel, FieldLabelProps } from './FieldLabel';
import { RequiredMark } from './RequiredMark';

export interface FormFieldProps extends Omit<FieldProps, 'invalid'> {
  label: ReactNode;
  /** Help text shown between the label and the control. */
  description?: ReactNode;
  /** Error message. When set, the control is marked invalid. */
  error?: ReactNode;
  /** Text of the required mark. */
  requiredLabel?: ReactNode;
  labelSize?: FieldLabelProps['size'];
  /** The control: `Input`, `Textarea`, `Select`, or anything that calls `useFieldControl`. */
  children: ReactNode;
}

/**
 * Label, description, control and error in the DADS order.
 * For any other layout, build it from `Field`, `FieldLabel`, `FieldDescription` and `FieldError`.
 */
export function FormField({
  label,
  description,
  error,
  required,
  requiredLabel,
  labelSize,
  children,
  ...rest
}: FormFieldProps) {
  return (
    <Field invalid={Boolean(error)} required={required} {...rest}>
      <FieldLabel size={labelSize}>
        {label}
        {required && <RequiredMark>{requiredLabel}</RequiredMark>}
      </FieldLabel>
      {description && <FieldDescription>{description}</FieldDescription>}
      {children}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
