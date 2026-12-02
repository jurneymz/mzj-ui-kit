import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Card.css';

/**
 * A grid of `Card`s: as many columns as fit, each at least 18em wide. Every card is the same
 * height, so the rows are even however much text each card has.
 */
export function CardGrid({ className, ...rest }: ComponentPropsWithoutRef<'ul'>) {
  return <ul className={cx(s.grid, className)} {...rest} />;
}
