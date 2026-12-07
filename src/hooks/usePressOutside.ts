import { useEffect } from 'react';
import { useLatest } from './useLatest';

/**
 * Calls `onOutside` when the person presses anywhere outside an element. `find` returns that
 * element at the moment of the press. Listens only while `active`.
 */
export function usePressOutside(
  find: () => Element | null | undefined,
  onOutside: () => void,
  active = true,
) {
  // The newest two functions, so the listener is only put on and taken off when `active` changes.
  const latest = useLatest({ find, onOutside });
  useEffect(() => {
    if (!active) return;
    const handlePress = (event: PointerEvent) => {
      const inside = latest.current.find();
      if (!inside) return;
      if (inside.contains(event.target as Node)) return;
      latest.current.onOutside();
    };
    document.addEventListener('pointerdown', handlePress);
    return () => document.removeEventListener('pointerdown', handlePress);
  }, [latest, active]);
}
