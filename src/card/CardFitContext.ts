import { createContext } from 'react';

/** The two texts of a card that can be set smaller. */
export type CardPart = 'title' | 'description';

export type CardOrientation = 'vertical' | 'horizontal';

export interface CardFit {
  /** How the cards of the grid are laid out. */
  orientation: CardOrientation;
  /** The size step every title of the grid is shown at: the smallest any of them needs. */
  title: number;
  /** The same for the descriptions. */
  description: number;
  /** A card says which step its own text needs. `null` when the card goes away. */
  report: (part: CardPart, cardId: string, step: number | null) => void;
}

/** A card on its own, outside a `CardGrid`: it only answers for itself. */
export const noGrid: CardFit = {
  orientation: 'vertical',
  title: 0,
  description: 0,
  report: () => undefined,
};

/**
 * Shared by the cards of one `CardGrid`, so they all use the same sizes: when one card has to set
 * its title or its description smaller, every card does, and the grid stays even.
 */
export const CardFitContext = createContext<CardFit>(noGrid);
