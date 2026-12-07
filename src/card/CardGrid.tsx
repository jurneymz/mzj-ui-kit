import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Card.css';
import { CardOrientationContext, type CardOrientation } from './CardOrientationContext';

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
 * A grid of `Card`s. The cards of a row are the same height, and all of them use the same text
 * sizes: the sizes follow the width of a card, and the cards of a grid are equally wide.
 */
export function CardGrid({
  orientation = 'vertical',
  columns = 'auto',
  className,
  ...rest
}: CardGridProps) {
  let width;
  if (columns === 1) {
    width = s.oneColumn;
  }

  return (
    <CardOrientationContext.Provider value={orientation}>
      <ul className={cx(s.grid[orientation], width, className)} {...rest} />
    </CardOrientationContext.Provider>
  );
}
