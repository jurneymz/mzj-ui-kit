import { useEffect, useRef, type ReactNode } from 'react';
import { EntranceContext } from './entranceContext';

export interface EntranceScopeProps {
  children: ReactNode;
}

/**
 * Goes around the items of a list. The items that come with the list do not play their entrance
 * (a page that opens does not flicker in); those added afterwards do. An item asks with
 * `useArrivedLater`.
 */
export function EntranceScope({ children }: EntranceScopeProps) {
  // Turns true once the list and its first items are on the page.
  const onThePage = useRef(false);
  useEffect(() => {
    onThePage.current = true;
  }, []);

  return <EntranceContext.Provider value={onThePage}>{children}</EntranceContext.Provider>;
}
