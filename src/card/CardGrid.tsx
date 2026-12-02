import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Card.css';
import { CardFitContext } from './CardFitContext';
import { useGridFit } from './useGridFit';

/**
 * A grid of `Card`s: as many columns as fit, each at least 18em wide. Every card is the same
 * height, and all of them use the same text sizes: when one card has to set its title or its
 * description smaller to fit, the others follow, so the grid stays even.
 */
export function CardGrid({ className, ...rest }: ComponentPropsWithoutRef<'ul'>) {
  const fit = useGridFit();

  return (
    <CardFitContext.Provider value={fit}>
      <ul className={cx(s.grid, className)} {...rest} />
    </CardFitContext.Provider>
  );
}
