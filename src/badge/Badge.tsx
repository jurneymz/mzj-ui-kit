import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import type { Tone } from '../tone/tone';
import * as s from './Badge.css';

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  /** Default: `neutral`. Colour is extra: the text alone must say the state. */
  tone?: Tone | 'neutral';
}

/** A short state label beside something: "Draft", "In progress", "Done", "Failed". */
export function Badge({ tone = 'neutral', className, ...rest }: BadgeProps) {
  return <span className={cx(s.badge[tone], className)} {...rest} />;
}
