import { createContext } from 'react';

export type CardOrientation = 'vertical' | 'horizontal';

/** How the cards of a `CardGrid` are laid out. A card on its own, outside a grid, stands. */
export const CardOrientationContext = createContext<CardOrientation>('vertical');
