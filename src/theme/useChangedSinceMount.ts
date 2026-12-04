import { useState } from 'react';

/**
 * Whether a value has changed since this part was put on the page. For a movement that belongs to
 * a change (a tab chosen, a suggestion decided) and must not play when the page opens on a part
 * that already was that way.
 */
export function useChangedSinceMount<Value>(value: Value): boolean {
  const [first] = useState(value);
  const [changed, setChanged] = useState(false);

  const differs = value !== first;
  const firstChange = differs && !changed;
  if (firstChange) setChanged(true);

  return changed || differs;
}
