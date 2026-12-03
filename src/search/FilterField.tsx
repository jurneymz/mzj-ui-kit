import type { ReactNode } from 'react';
import { FormField } from '../form/field/FormField';
import * as s from './Search.css';

export interface FilterFieldProps {
  /** What this filter is about: "Status". */
  label: ReactNode;
  /** The control: a `Select`, a `DatePicker`. */
  children: ReactNode;
}

/** One filter of a `FilterBar`: a small label above its control, as wide as the control needs. */
export function FilterField({ label, children }: FilterFieldProps) {
  return (
    <FormField label={label} labelSize="sm" className={s.filterField}>
      {children}
    </FormField>
  );
}
