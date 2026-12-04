import { useContext, useState } from 'react';
import { EntranceContext } from './entranceContext';

/**
 * Whether this part was added to a list that was already on the page (see `EntranceScope`).
 * Decided once, when the part is put on the page. Outside a list it is false: nothing to arrive in.
 */
export function useArrivedLater(): boolean {
  const onThePage = useContext(EntranceContext);
  const [later] = useState(() => onThePage?.current ?? false);
  return later;
}
