import { useContext, useId, useLayoutEffect } from 'react';
import { CardFitContext, type CardPart } from './CardFitContext';

/** The step the whole grid uses for the titles, or for the descriptions. */
export function useGridStep(part: CardPart) {
  return useContext(CardFitContext)[part];
}

/** Tells the grid which step this card's own text needs, and takes it back when the card goes. */
export function useReportStep(part: CardPart, own: number) {
  const { report } = useContext(CardFitContext);
  const cardId = useId();

  useLayoutEffect(() => {
    report(part, cardId, own);
  }, [report, part, cardId, own]);

  useLayoutEffect(() => () => report(part, cardId, null), [report, part, cardId]);
}
