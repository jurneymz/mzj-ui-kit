/** The selected keys with one key added, or taken away when it was there. */
export function toggleKey(selected: string[], key: string): string[] {
  if (selected.includes(key)) return selected.filter((other) => other !== key);
  return [...selected, key];
}

/** How many of the rows that show are selected: none, some or all of them. */
export function selectedShare(keys: string[], selected: string[]): 'none' | 'some' | 'all' {
  const count = keys.filter((key) => selected.includes(key)).length;
  if (count === 0) return 'none';
  if (count < keys.length) return 'some';
  return 'all';
}

/**
 * What the box in the header asks for. All the rows that show are selected: they are taken away.
 * Otherwise they are all added. Selected rows that do not show (another page) are kept.
 */
export function toggleAll(keys: string[], selected: string[]): string[] {
  const elsewhere = selected.filter((key) => !keys.includes(key));
  if (selectedShare(keys, selected) === 'all') return elsewhere;
  return [...elsewhere, ...keys];
}
