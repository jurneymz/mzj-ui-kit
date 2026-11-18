import type { ComponentPropsWithoutRef } from 'react';
import * as s from './Stepper.css';

/** Ordered list of <Step>. Give it an `aria-label` that says what the steps are. */
export function Stepper({ className, ...rest }: ComponentPropsWithoutRef<'ol'>) {
  return <ol className={[s.stepper, className].filter(Boolean).join(' ')} {...rest} />;
}
