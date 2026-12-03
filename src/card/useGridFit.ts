import { useCallback, useMemo, useRef, useState } from 'react';
import type { CardFit, CardOrientation, CardPart } from './CardFitContext';

type Steps = Map<string, number>;

function largest(steps: Steps) {
  let most = 0;
  for (const step of steps.values()) most = Math.max(most, step);
  return most;
}

/**
 * Behind `CardGrid`: keeps the step each card needs for its title and for its description, and
 * gives every card the largest of them, so one long text sets the size for the whole grid.
 */
export function useGridFit(orientation: CardOrientation): CardFit {
  const needed = useRef<Record<CardPart, Steps>>({ title: new Map(), description: new Map() });
  const [title, setTitle] = useState(0);
  const [description, setDescription] = useState(0);

  const report = useCallback((part: CardPart, cardId: string, step: number | null) => {
    const steps = needed.current[part];
    if (step === null) steps.delete(cardId);
    else steps.set(cardId, step);

    if (part === 'title') setTitle(largest(steps));
    else setDescription(largest(steps));
  }, []);

  return useMemo(
    () => ({ orientation, title, description, report }),
    [orientation, title, description, report],
  );
}
