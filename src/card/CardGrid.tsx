import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Card.css';
import { CardFitContext, type CardOrientation } from './CardFitContext';
import { useGridFit } from './useGridFit';

export interface CardGridProps extends ComponentPropsWithoutRef<'ul'> {
  /**
   * `vertical` (default): the picture above the words, several cards to a row.
   * `horizontal`: the picture beside the words. A card alone in its row stops at the width of a
   * column of text; a card that gets too narrow to lie stands up by itself.
   */
  orientation?: CardOrientation;
  /**
   * `auto` (default): as many cards to a row as fit.
   * `1`: one card to a row, as wide as the grid.
   */
  columns?: 'auto' | 1;
}

/**
 * A grid of `Card`s. Every card is the same shape, and all of them use the same text sizes: when
 * one card has to set its title or its description smaller to fit, the others follow, so the grid
 * stays even.
 */
export function CardGrid({
  orientation = 'vertical',
  columns = 'auto',
  className,
  ...rest
}: CardGridProps) {
  const fit = useGridFit(orientation);

  let width;
  if (columns === 1) {
    width = s.oneColumn;
  }

  return (
    <CardFitContext.Provider value={fit}>
      <ul className={cx(s.grid[orientation], width, className)} {...rest} />
    </CardFitContext.Provider>
  );
}
