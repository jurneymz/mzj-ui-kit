import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Card.css';
import { CardFitContext, type CardOrientation } from './CardFitContext';
import { useGridFit } from './useGridFit';

export interface CardGridProps extends ComponentPropsWithoutRef<'ul'> {
  /**
   * `vertical` (default): the picture above the words, several cards to a row.
   * `horizontal`: the picture beside the words, one or two wide cards to a row. A card that gets
   * too narrow for that stands up by itself.
   */
  orientation?: CardOrientation;
}

/**
 * A grid of `Card`s. Every card is the same shape, and all of them use the same text sizes: when
 * one card has to set its title or its description smaller to fit, the others follow, so the grid
 * stays even.
 */
export function CardGrid({ orientation = 'vertical', className, ...rest }: CardGridProps) {
  const fit = useGridFit(orientation);

  return (
    <CardFitContext.Provider value={fit}>
      <ul className={cx(s.grid[orientation], className)} {...rest} />
    </CardFitContext.Provider>
  );
}
